# CareerHub — Job Portal

A local college-project prototype using Next.js, React, CSS and SQLite. It supports employer and applicant registration, vacancy CRUD, job search and filtering, PDF resume upload, application status management, dashboard analytics and keyword-based resume matching.

## Setup

1. Install Node.js 22 LTS and npm.
2. Install Poppler for PDF text extraction (macOS: `brew install poppler`).
3. Run `npm install`.
4. Run `npm run dev` and visit http://localhost:3000.
5. Register an employer account. To create 50 fictional demo vacancies, stop the server and run `node seed-jobs.cjs YOUR_EMPLOYER_EMAIL` from the project directory. Restart the server with `npm run dev`.

SQLite creates data/portal.db automatically. The database and personal resumes are excluded from Git.

## Demonstration

Register as an employer, post a vacancy, log out, register a separate applicant account, find the vacancy and upload a text-based PDF resume. Check the resume match and submit the application. Log back into the employer account to review applications and update their status. Applicants can see their updated status.

Resume matching compares recognized skill keywords in the job description and resume; it is not a trained ML model or hiring probability. Image-only PDFs are not supported.

## Database and security

Tables: users, sessions, jobs, applications. Passwords are salted and hashed with scrypt. Sessions are stored in the database. Resume downloads are limited to the applicant and job owner. Deleting a vacancy deletes related applications. PDF limit: 5 MB. Duplicate applications are prevented.

Local prototype only: production deployment requires HTTPS, persistent storage, malware scanning, rate limits, backups and further security testing. Demo jobs are not real openings.
