// Cloudflare Pages Function: POST /api/contact
//
// Replaces the Express route from server/routes.ts when the site runs on
// Cloudflare Pages. The contact form (client/src/hooks/use-contact.ts) talks to
// it exactly as before: same URL, same JSON body, same responses.
//
// Messages are saved to the `contact_inquiries` table in Supabase through its
// REST API. Set these in Cloudflare → your Pages project → Settings →
// Variables and Secrets (type: Secret):
//   SUPABASE_URL         e.g. https://xxxxxxxx.supabase.co
//   SUPABASE_SECRET_KEY  the server-only "secret" / "service_role" key

import { z } from "zod";

interface Env {
  SUPABASE_URL?: string;
  SUPABASE_SECRET_KEY?: string;
}

type Ctx = { request: Request; env: Env };

// Mirrors insertContactInquirySchema in shared/schema.ts
const contactSchema = z.object({
  name: z.string({ required_error: "Name is required" }).trim().min(1, "Name is required").max(200),
  email: z.string({ required_error: "Email is required" }).trim().email("Please enter a valid email").max(320),
  message: z.string({ required_error: "Message is required" }).trim().min(1, "Message is required").max(5000),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

export async function onRequestPost({ request, env }: Ctx): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ message: "Invalid request body" }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.errors[0];
    return json({ message: issue.message, field: issue.path.join(".") }, 400);
  }

  if (!env.SUPABASE_URL || !env.SUPABASE_SECRET_KEY) {
    console.error("Contact form: SUPABASE_URL / SUPABASE_SECRET_KEY are not set");
    return json({ message: "The contact form isn't configured yet. Please reach us on WhatsApp." }, 500);
  }

  const res = await fetch(`${env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/contact_inquiries`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: env.SUPABASE_SECRET_KEY,
      Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}`,
      Prefer: "return=representation",
    },
    body: JSON.stringify(parsed.data),
  });

  if (!res.ok) {
    console.error("Contact form: Supabase insert failed", res.status, await res.text());
    return json({ message: "Couldn't send your message. Please try again." }, 500);
  }

  const [row] = (await res.json()) as Array<Record<string, unknown>>;
  return json(
    {
      id: row?.id,
      name: row?.name ?? parsed.data.name,
      email: row?.email ?? parsed.data.email,
      message: row?.message ?? parsed.data.message,
      createdAt: row?.created_at ?? null,
    },
    201,
  );
}

export function onRequest(): Response {
  return json({ message: "Method not allowed" }, 405);
}
