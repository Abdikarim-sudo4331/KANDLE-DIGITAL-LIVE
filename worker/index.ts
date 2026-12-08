// Cloudflare Worker entry. Only /api/* requests reach this code (see
// run_worker_first in wrangler.jsonc); every other request is served directly
// from the static site in dist/public.

import { handleContact, json, type ContactEnv } from "./contact";

interface Env extends ContactEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/contact") {
      if (request.method !== "POST") return json({ message: "Method not allowed" }, 405);
      return handleContact(request, env);
    }

    if (pathname.startsWith("/api/")) return json({ message: "Not found" }, 404);

    return env.ASSETS.fetch(request);
  },
};
