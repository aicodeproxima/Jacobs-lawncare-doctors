# Jacobs Lawn Care Doctors

Source for the Next.js site at `www.jacobslawncaredoctors.com`. It includes the home, contact, gallery, reviews and privacy pages, service and service-area pages, and the reviews API. The public gallery photos are bundled in `public/`. The archived dashboard and booking source is under `src/app/_archived_*` and has no public routes.

## Run on your computer

Use Node.js 24 and npm. Copy `.env.example` to `.env.local`, fill in the integrations you want to use, then run:

```sh
npm ci
npm run dev
```

Open `http://localhost:3001`. For a production build, run `npm run build` followed by `npm start`. The production server defaults to port 3000 and supports the dynamic reviews API and Next.js image optimization.

## Deploy to your own hosting

On Vercel, import this repository into the client's account. Use the **Next.js** framework preset, the repository root and Node.js 24. Set the environment variables before the first build. On another Node.js host, use `npm ci`, `npm run build` and `npm start`, with HTTPS in front of the application. Keep `public/` with the application.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Required for both public quote forms. Use a Web3Forms key that delivers to the client's inbox. The key is browser-visible. |
| `NEXT_PUBLIC_NTFY_TOPIC` | Optional phone alerts for quote submissions. Use a topic the client subscribes to. It is browser-visible. |
| `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` | Server-side Places API (New) configuration for live Google reviews. The production reviews endpoint currently serves bundled fallback reviews. For the same review content, leave the API key empty. |
| `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Client's Supabase project URL and publishable or legacy anon key for the archived booking and dashboard code. The current public forms and gallery work without Supabase. |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only credential for the archived Supabase admin helper, if used. |

`NEXT_PUBLIC_` variables are included at build time. Rebuild after changing them. The live site has canonical URLs, sitemap and structured data for `jacobslawncaredoctors.com`. Keep that domain when taking over hosting. For a permanent move to a different domain, update those URLs in the app before indexing the new site.

See the [Supabase restore guide](supabase/README.md) if taking over the historical backend. Before switching DNS, open the new deployment on desktop and mobile, confirm the gallery and reviews render, and send a test quote from both forms to the client's configured inbox and phone. Then add the apex and `www` domains to the new host and update DNS using the records provided by that host.

## Production source

The June 26, 2026 production deployment `dpl_ihgzjimZNC74XyeDDVAueHG4f9Ly` was uploaded via Vercel CLI with no associated Git SHA. The recovered archive matched all 233 source-file hashes listed by Vercel. The runtime source and assets are from that upload. The handoff moves quote delivery settings into environment variables, encodes notification headers containing Unicode, reveals gallery images that finished loading before hydration, and adds hosting and database restore instructions. It excludes local tooling, screenshots, contracts and unused backup copies.
