# Supabase RLS Audit — Sample Report

Anonymised sample of a written Supabase RLS audit report (tenant policies, grants, and `SECURITY DEFINER` functions). Prepared by Cenk AI Studios as a handoff demo — not a live audit of a real client database.

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000/sample-report](http://localhost:3000/sample-report).

For a production build: `npm run build` then `npm start`.

## What this demonstrates

The shape of the deliverable: overall verdict, severity levels, and findings with impact, read-only proof SQL, and fix guidance. It shows how a fixed-scope RLS audit is presented — not a product app.
