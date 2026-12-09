import { createHash } from "node:crypto";
import { readFile, rename, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const credentialsPath = path.join(projectRoot, "data", "credentials.json");
const maxImportBytes = 10 * 1024 * 1024;

function cleanText(value) {
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeHeader(value) {
  return value.toLowerCase().replace(/^\uFEFF/, "").replace(/[^a-z0-9]/g, "");
}

export function parseCsv(contents) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const input = contents.replace(/^\uFEFF/, "");

  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];
    if (quoted) {
      if (character === '"' && input[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"' && field.length === 0) {
      quoted = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && input[index + 1] === "\n") index += 1;
      row.push(field);
      if (row.some((value) => value.trim() !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }

  if (quoted) throw new Error("The CSV has an unterminated quoted field.");
  row.push(field);
  if (row.some((value) => value.trim() !== "")) rows.push(row);
  return rows;
}

function findColumn(headers, candidates) {
  const normalizedHeaders = headers.map(normalizeHeader);
  for (const candidate of candidates) {
    const index = normalizedHeaders.indexOf(candidate);
    if (index !== -1) return index;
  }
  return -1;
}

function getCell(row, index) {
  return index < 0 ? "" : cleanText(row[index] ?? "");
}

function safeHttpsUrl(value, label, rowNumber) {
  if (!value) return undefined;
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`Row ${rowNumber}: ${label} must be a valid HTTPS URL.`);
  }
  if (url.protocol !== "https:") {
    throw new Error(`Row ${rowNumber}: ${label} must use HTTPS.`);
  }
  return url.toString();
}

export function parseCertificationsCsv(contents) {
  const [headers, ...rows] = parseCsv(contents);
  if (!headers) throw new Error("The CSV is empty.");
  const columns = {
    title: findColumn(headers, ["name", "certificationname", "certificatename", "title"]),
    issuer: findColumn(headers, ["issuingorganization", "authority", "issuer", "organization"]),
    issueDate: findColumn(headers, ["issuedate", "dateissued", "startedon"]),
    expirationDate: findColumn(headers, ["expirationdate", "expirydate", "dateexpires", "finishedon"]),
    credentialId: findColumn(headers, ["credentialid", "licensenumber", "id"]),
    verificationUrl: findColumn(headers, ["credentialurl", "verificationurl", "url"]),
  };

  if (columns.title < 0 || columns.issuer < 0) {
    throw new Error("The CSV must include Name and Issuing organization columns.");
  }

  return rows.map((row, index) => {
    const rowNumber = index + 2;
    const title = getCell(row, columns.title);
    const issuer = getCell(row, columns.issuer);
    if (!title || !issuer) {
      throw new Error(`Row ${rowNumber}: certificate name and issuing organization are required.`);
    }

    return {
      id: stableId(getCell(row, columns.credentialId), getCell(row, columns.verificationUrl), title, issuer),
      category: "certification",
      title,
      issuer,
      ...(getCell(row, columns.issueDate) && { issueDate: getCell(row, columns.issueDate) }),
      ...(getCell(row, columns.expirationDate) && { expirationDate: getCell(row, columns.expirationDate) }),
      ...(getCell(row, columns.credentialId) && { credentialId: getCell(row, columns.credentialId) }),
      ...(getCell(row, columns.verificationUrl) && {
        verificationUrl: safeHttpsUrl(getCell(row, columns.verificationUrl), "Credential URL", rowNumber),
      }),
    };
  });
}

function stableId(credentialId, verificationUrl, title, issuer) {
  const identity = credentialId
    ? `id:${credentialId.toLowerCase()}`
    : verificationUrl
      ? `url:${verificationUrl.toLowerCase()}`
      : `name:${title.toLowerCase().trim()}|issuer:${issuer.toLowerCase().trim()}`;
  const digest = createHash("sha256").update(identity).digest("hex").slice(0, 16);
  return `linkedin-${digest}`;
}

function normalizedIdentity(value) {
  return value.trim().toLowerCase().replace(/\/+$/, "");
}

function canonicalTitle(value) {
  const title = normalizedIdentity(value).replace(/[^a-z0-9]+/g, " ").trim();
  if (title.includes("cyber security")) return "cyber security";
  if (title.includes("data analytics") || title.includes("data science and analytics")) return "data analytics";
  return title;
}

function findExistingIndex(records, incoming) {
  const sameCredentialId = incoming.credentialId
    ? records.findIndex((record) => (record.category === "certification" || record.category === "badge") &&
      record.credentialId &&
      canonicalTitle(record.title) === canonicalTitle(incoming.title) &&
      normalizedIdentity(record.credentialId) === normalizedIdentity(incoming.credentialId))
    : -1;
  if (sameCredentialId >= 0) return sameCredentialId;

  const sameUrl = incoming.verificationUrl
    ? records.findIndex((record) => (record.category === "certification" || record.category === "badge") &&
      record.verificationUrl &&
      canonicalTitle(record.title) === canonicalTitle(incoming.title) &&
      normalizedIdentity(record.verificationUrl) === normalizedIdentity(incoming.verificationUrl))
    : -1;
  if (sameUrl >= 0) return sameUrl;

  return records.findIndex((record) =>
    (record.category === "certification" || record.category === "badge") &&
    canonicalTitle(record.title) === canonicalTitle(incoming.title) &&
    (!record.credentialId || !incoming.credentialId ||
      normalizedIdentity(record.credentialId) === normalizedIdentity(incoming.credentialId)) &&
    (!record.verificationUrl || !incoming.verificationUrl ||
      normalizedIdentity(record.verificationUrl) === normalizedIdentity(incoming.verificationUrl)));
}

export function mergeCertifications(records, imported) {
  const merged = [...records];
  let added = 0;
  let updated = 0;

  for (const incoming of imported) {
    const index = findExistingIndex(merged, incoming);
    if (index < 0) {
      merged.push(incoming);
      added += 1;
      continue;
    }

    const existingCategory = merged[index].category;
    const categoryToPreserve =
      existingCategory === "badge" || existingCategory === "achievement"
        ? existingCategory
        : incoming.category;
    merged[index] = {
      ...merged[index],
      ...Object.fromEntries(Object.entries(incoming).filter(([, value]) => value !== undefined)),
      category: categoryToPreserve,
    };
    updated += 1;
  }

  return { records: merged, added, updated };
}

async function importFile(inputPath) {
  if (!inputPath) throw new Error("Usage: npm run credentials:import -- <path-to-Certifications.csv>");
  const resolvedInput = path.resolve(process.cwd(), inputPath);
  const inputInfo = await stat(resolvedInput);
  if (!inputInfo.isFile()) throw new Error("The import path must point to a CSV file.");
  if (inputInfo.size > maxImportBytes) throw new Error("The CSV exceeds the 10 MB import limit.");

  const imported = parseCertificationsCsv(await readFile(resolvedInput, "utf8"));
  if (!imported.length) throw new Error("The CSV contains no certification records.");

  const existing = JSON.parse(await readFile(credentialsPath, "utf8"));
  if (!Array.isArray(existing)) throw new Error("data/credentials.json must contain a JSON array.");
  const result = mergeCertifications(existing, imported);
  const temporaryPath = `${credentialsPath}.tmp`;

  await writeFile(temporaryPath, `${JSON.stringify(result.records, null, 2)}\n`, "utf8");
  await rename(temporaryPath, credentialsPath);
  console.log(`LinkedIn certifications imported: ${result.added} added, ${result.updated} updated.`);
  console.log("Run npm run build and deploy the updated data to publish the changes.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  importFile(process.argv[2]).catch((error) => {
    console.error(`Certification import failed: ${error.message}`);
    process.exitCode = 1;
  });
}
