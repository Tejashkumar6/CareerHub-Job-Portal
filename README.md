# CareerHub — Job Portal (cloud version)

Next.js and Neon PostgreSQL. Register employers and applicants, manage vacancies, filter jobs, submit PDF resumes (maximum 4 MB), compare recognized skills, and review applications. Fifty fictional jobs initialize automatically. The demo employer is not a login account; register your own employer and post a vacancy to demonstrate application review.

## Deploy

Import this repository into Vercel as Next.js, select Node 22, and set DATABASE_URL to your Neon pooled PostgreSQL connection string. Never commit the connection string. Deploy and open the homepage; the API creates its schema and demo vacancies automatically. For local development use npm install, configure DATABASE_URL in .env.local, and npm run dev. Use a separate database for development. The original SQLite version is preserved on branch local-sqlite.

This is a college demonstration, not production hiring software. Use fictional resumes only. Keyword matching is not a hiring prediction. Scanned PDFs are unsupported. Before real-world use add abuse prevention, malware scanning, email verification and privacy controls. Existing local accounts and applications are not migrated.
