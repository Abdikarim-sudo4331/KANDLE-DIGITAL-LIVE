# Kandle Digital website

React + Vite + Tailwind + Framer Motion. Hosted on **Cloudflare Workers** (static assets +
a small Worker for the contact form).

## Cloudflare settings

Workers & Pages → **kandle-digital-live** → Settings → Build:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` (leave as default) |

Everything else comes from `wrangler.jsonc`:
- static site from `dist/public`, with single-page-app fallback so deep links work
- `worker/index.ts` handles `/api/*` only

Node version comes from `.nvmrc` (22).

### Contact form

`worker/contact.ts` handles `POST /api/contact` and saves messages to the
`contact_inquiries` table in Supabase. Add these under **Settings → Variables and Secrets**
(type **Secret**), then redeploy:

- `SUPABASE_URL`
- `SUPABASE_SECRET_KEY`

## Scripts

- `npm run dev` – local dev server (Express + Vite) on port 5000
- `npm run build` – static build → `dist/public`
- `npm run build:server` – full Node build (client + Express server) for Node hosting
