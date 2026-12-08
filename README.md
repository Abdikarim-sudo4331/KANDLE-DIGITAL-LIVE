# Kandle Digital website

React + Vite + Tailwind + Framer Motion. Hosted on **Cloudflare Workers** as a static site
(no server code runs on Cloudflare).

## Cloudflare settings

Workers & Pages → **kandle-digital-live** → Settings → Build:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` (leave as default) |

Everything else comes from `wrangler.jsonc`: the site is served from `dist/public`, with
single-page-app fallback so links like `/services` work when opened directly.
Node version comes from `.nvmrc` (22).

## Contact form

Messages are emailed to you by [Web3Forms](https://web3forms.com) (free, 250 messages/month).
The form sends straight from the visitor's browser to Web3Forms.

To set it up, get an Access Key at web3forms.com and paste it into
`client/src/lib/contact-config.ts`, then push. The key is safe to keep in the code.

## Scripts

- `npm run dev` – local dev server on port 5000
- `npm run build` – static build → `dist/public`
- `npm run build:server` – full Node build (client + Express server) for Node hosting
