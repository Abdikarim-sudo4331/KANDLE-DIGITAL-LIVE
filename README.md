# Kandle Digital website

React + Vite + Tailwind + Framer Motion. Hosted on **Cloudflare Pages**.

## Cloudflare Pages settings

| Setting | Value |
|---|---|
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist/public` |
| Root directory | *(leave empty)* |
| Node version | from `.nvmrc` (22) |

### Contact form

`functions/api/contact.ts` handles `POST /api/contact` on Cloudflare and saves messages
to the `contact_inquiries` table in Supabase. Add these under
**Settings → Variables and Secrets** (type **Secret**), then redeploy:

- `SUPABASE_URL`
- `SUPABASE_SECRET_KEY`

## Scripts

- `npm run dev` – local dev server (Express + Vite) on port 5000
- `npm run build` – static build for Cloudflare Pages → `dist/public`
- `npm run build:server` – full Node build (client + Express server) for Node hosting
