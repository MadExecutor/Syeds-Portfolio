import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { mergeCertifications, parseCertificationsCsv } from "./import-linkedin-certifications.mjs";

const sampleCsv = `Name,Issuing organization,Issue date,Expiration date,Credential ID,Credential URL
"AI, Foundations",Example Institute,May 2025,,CERT-123,https://example.com/verify/123`;

test("parses quoted CSV fields and maps LinkedIn export columns", () => {
  const [credential] = parseCertificationsCsv(sampleCsv);
  assert.equal(credential.title, "AI, Foundations");
  assert.equal(credential.issuer, "Example Institute");
  assert.equal(credential.issueDate, "May 2025");
  assert.equal(credential.credentialId, "CERT-123");
  assert.equal(credential.verificationUrl, "https://example.com/verify/123");
});

test("maps LinkedIn Certifications.csv export headers", () => {
  const [credential] = parseCertificationsCsv(
    "Name,Url,Authority,Started On,Finished On,License Number\n" +
    "CCNA Routing and Switching,https://example.com/cert,Example Authority,Mar 2025,Jun 2025,CCNA-123",
  );
  assert.equal(credential.title, "CCNA Routing and Switching");
  assert.equal(credential.issuer, "Example Authority");
  assert.equal(credential.issueDate, "Mar 2025");
  assert.equal(credential.expirationDate, "Jun 2025");
  assert.equal(credential.credentialId, "CCNA-123");
  assert.equal(credential.verificationUrl, "https://example.com/cert");
});

test("rejects non-HTTPS credential links and malformed export headers", () => {
  assert.throws(
    () => parseCertificationsCsv(sampleCsv.replace("https://example.com", "http://example.com")),
    /must use HTTPS/,
  );
  assert.throws(() => parseCertificationsCsv("Course,Provider\nCourse,School"), /Name and Issuing organization/);
});

test("updates matching credentials and does not add duplicates", () => {
  const existing = [{
    id: "local-cert",
    category: "certification",
    title: "AI Foundations",
    issuer: "Example Institute",
    credentialId: "cert-123",
    description: "Keep locally supplied detail",
  }];
  const imported = parseCertificationsCsv(sampleCsv.replace('"AI, Foundations"', "AI Foundations"));
  const result = mergeCertifications(existing, imported);

  assert.equal(result.added, 0);
  assert.equal(result.updated, 1);
  assert.equal(result.records.length, 1);
  assert.equal(result.records[0].issueDate, "May 2025");
  assert.equal(result.records[0].description, "Keep locally supplied detail");
});

test("keeps same-title records with distinct credential IDs separate", () => {
  const first = parseCertificationsCsv(sampleCsv);
  const second = parseCertificationsCsv(
    sampleCsv.replace("CERT-123", "CERT-456").replace("/verify/123", "/verify/456"),
  );
  const result = mergeCertifications(first, second);

  assert.equal(result.added, 1);
  assert.equal(result.updated, 0);
  assert.equal(result.records.length, 2);
});

test("imports an export file, updates it on re-import, and writes one record", async () => {
  const projectCopy = await mkdtemp(path.join(os.tmpdir(), "credentials-import-test-"));
  const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  const copiedScripts = path.join(projectCopy, "scripts");
  const copiedData = path.join(projectCopy, "data");
  const scriptPath = path.join(copiedScripts, "import-linkedin-certifications.mjs");
  const dataPath = path.join(copiedData, "credentials.json");
  const csvPath = path.join(projectCopy, "Certifications.csv");

  try {
    await mkdir(copiedScripts, { recursive: true });
    await mkdir(copiedData, { recursive: true });
    await copyFile(path.join(projectRoot, "scripts", "import-linkedin-certifications.mjs"), scriptPath);
    await writeFile(dataPath, "[]\n");
    await writeFile(csvPath, sampleCsv);

    const firstImport = spawnSync(process.execPath, [scriptPath, csvPath], { encoding: "utf8" });
    assert.equal(firstImport.status, 0, firstImport.stderr);
    assert.match(firstImport.stdout, /1 added, 0 updated/);

    await writeFile(csvPath, sampleCsv.replace("May 2025", "June 2025"));
    const secondImport = spawnSync(process.execPath, [scriptPath, csvPath], { encoding: "utf8" });
    assert.equal(secondImport.status, 0, secondImport.stderr);
    assert.match(secondImport.stdout, /0 added, 1 updated/);

    const records = JSON.parse(await readFile(dataPath, "utf8"));
    assert.equal(records.length, 1);
    assert.equal(records[0].issueDate, "June 2025");
  } finally {
    await rm(projectCopy, { recursive: true, force: true });
  }
});
