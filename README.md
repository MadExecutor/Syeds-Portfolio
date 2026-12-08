# Syed Muhammad — Portfolio

A responsive, editorial-style portfolio built with Next.js, React, TypeScript, GSAP ScrollTrigger, Lenis, Framer Motion (available for future micro-interactions), and Lucide icons.

## Run locally

1. Install Node.js (LTS recommended).
2. Extract this project.
3. Open the project folder in VS Code.
4. Open a terminal in the project folder and run:

```bash
npm install
npm run dev
```

5. Visit http://localhost:3000

## Before publishing

- Add your professional portrait or a custom hero visual.
- Add verified GitHub/live-demo URLs for each project in `data/portfolio.ts`.
- Add your preferred public contact email or a contact link in the contact section.
- Review the credentials in `data/credentials.json` and add dates, credential IDs, certificate image URLs, and verification links when available.
- Verify the timeline wording and dates before publishing.
- Replace any project descriptions or technology lists that need correction.

## Credentials

The dedicated `/credentials` page reads its certifications, badges, and achievements from `data/credentials.json`. Counts are derived from those records. The initial certificates and milestones come from the information already supplied in the portfolio and resume; missing dates and verification links are intentionally left blank. The IBM AI Literacy badge is listed without an image or verification link until those details are supplied.

There is no database or authenticated admin service in this project. For a deployment-safe import, use LinkedIn's own account data archive and update the static JSON locally. This keeps the import operation private to the maintainer's machine and avoids a public upload endpoint.

1. In LinkedIn, open **Settings & Privacy → Data privacy → Download your data**, request the archive containing certifications, and download it from the email link.
2. Extract `Certifications.csv` from the archive.
3. From the project root, run:

   ```bash
   npm run credentials:import -- "C:\path\to\Certifications.csv"
   ```

   The importer validates required fields and HTTPS credential links, sanitizes text, and merges records by credential ID, verification URL, or certificate name plus issuer. Re-importing an export updates matching records rather than adding duplicates. Existing optional details are retained when a later export leaves those fields blank.
4. Review the changes in `data/credentials.json`, run `npm run build`, then deploy the updated project. The deployed page reflects imported records after the next build and deployment.

LinkedIn's [general Profile API](https://learn.microsoft.com/en-us/linkedin/shared/integrations/people/profile-api) does not expose certification records, and access to its profile APIs is restricted to approved developers. OAuth/basic profile access is not a certifications integration. The official [Member Data Portability API](https://learn.microsoft.com/en-us/linkedin/dma/member-data-portability/member-data-portability-member) is limited to eligible EU/EEA/Switzerland members; this portfolio therefore uses the [account data archive](https://www.linkedin.com/help/linkedin/answer/a1339364) rather than claiming real-time synchronization. LinkedIn includes a Certifications file only when applicable to the account.

No environment variables are required. Run the importer tests with `npm run test:credentials`.

## Deploy to Vercel

Push the project to GitHub, import the repository in Vercel, and deploy with the default Next.js settings. No backend or environment variables are required for this version.

## Project structure

- `app/` — Next.js App Router pages and global styling
- `components/` — portfolio sections, reveal animation, smooth scrolling, and credentials UI
- `data/portfolio.ts` — editable profile, projects, skills, and timeline content
- `data/credentials.json` — credentials records used to build the `/credentials` page
- `scripts/import-linkedin-certifications.mjs` — local LinkedIn Certifications CSV importer

The project intentionally contains no backend, database, authentication, or server API.
