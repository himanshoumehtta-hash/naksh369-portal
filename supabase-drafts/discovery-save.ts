// NAKSH369 MOMENT Discovery: stores a visitor's result in the private funnel.discovery_results table.
// Form v2 (Dec 24): name, email, WhatsApp, a goal area, the accepted disclaimer and consent are required before the result shows.
// The email and WhatsApp copies are marked "queued" only. Nothing is sent from here: sending waits on a sender being set up.
// 24 Dec 2026: per-visitor limit added (10 saved results an hour from one address), on top of the per-email limit.
// 28 Dec 2026: optional decision-style answers (five choices, 0 to 3). The style is worked out here from the answers, not taken from the browser.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const LIVE = new Set(["https://naksh369.com", "https://www.naksh369.com", "https://main--naksh369.netlify.app"]);
const PREVIEW = /^https:\/\/deploy-preview-\d+--naksh369\.netlify\.app$/;
const okOrigin = (o: string) => LIVE.has(o) || PREVIEW.test(o);
const GOALS = ["career", "relationships", "family", "money", "learning", "happiness", "wellbeing", "business"];
const STYLES = ["strategist", "pioneer", "connector", "builder"];
const cap = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const bool = (v: unknown) => v === true;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const WA = /^\+?\d{7,15}$/;

// Same rule as lib/decisionStyle.ts on the site: most-chosen option wins; on a tie, the first answer decides.
function styleOf(a: number[]): string {
  const counts = [0, 0, 0, 0];
  a.forEach((x) => { counts[x] += 1; });
  const max = Math.max(...counts);
  const tied = counts.map((c, i) => (c === max ? i : -1)).filter((i) => i >= 0);
  return STYLES[tied.includes(a[0]) ? a[0] : tied[0]];
}

// Per-visitor limit (security review, 24 Dec 2026). Only a one-way hash of the IP address is stored, for a day.
// Fails open: if the check itself errors, the visitor is let through, so lead capture never breaks because of it.
async function ipKey(req: Request, kind: string): Promise<string> {
  const ip = (req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0] || req.headers.get("x-real-ip") || "").trim();
  if (!ip) return "";
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(kind + "|" + ip));
  return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
// deno-lint-ignore no-explicit-any
async function withinLimit(sb: any, req: Request, kind: string, limit: number, seconds: number): Promise<boolean> {
  try {
    const key = await ipKey(req, kind);
    if (!key) return true;
    const { data, error } = await sb.rpc("funnel_rate_ok", { p_kind: kind, p_key: key, p_limit: limit, p_seconds: seconds });
    return error ? true : data !== false;
  } catch { return true; }
}

function cors(origin: string) {
  return {
    "Access-Control-Allow-Origin": okOrigin(origin) ? origin : "https://www.naksh369.com",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type",
    "Vary": "Origin",
  };
}
const json = (body: unknown, status: number, origin: string) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(origin), "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405, origin);
  if (!okOrigin(origin)) return json({ ok: false, error: "origin" }, 403, origin);

  const raw = await req.text();
  if (raw.length > 8000) return json({ ok: false, error: "too_large" }, 413, origin);
  let b: Record<string, unknown>;
  try { b = JSON.parse(raw); } catch { return json({ ok: false, error: "bad_json" }, 400, origin); }

  // Honeypot: real visitors never fill the hidden "company" field.
  if (cap(b.company, 50)) return json({ ok: true }, 200, origin);

  // The old optional-save form (version 1) was retired on 24 Dec 2026, when the required-details form went live.
  const ver = Number(b.form_version) === 2 ? 2 : 1;
  if (ver !== 2) return json({ ok: false, error: "old_form" }, 410, origin);
  const track = cap(b.track, 10);
  const goal = cap(b.goal_area, 20);
  const scores = Array.isArray(b.scores) ? b.scores.map((n) => Number(n)) : [];
  const channel = cap(b.preferred_channel, 10);
  const email = cap(b.email, 200).toLowerCase();
  const whatsapp = cap(b.whatsapp, 30).replace(/[^\d+]/g, "");
  if (!["life", "business"].includes(track) || !GOALS.includes(goal)) return json({ ok: false, error: "goal" }, 400, origin);
  if (scores.length !== 6 || scores.some((s) => ![20, 40, 60, 80, 100].includes(s))) return json({ ok: false, error: "scores" }, 400, origin);
  if (!cap(b.name, 120)) return json({ ok: false, error: "name" }, 400, origin);
  if (!["email", "whatsapp"].includes(channel)) return json({ ok: false, error: "channel" }, 400, origin);
  if (email && !EMAIL.test(email)) return json({ ok: false, error: "email" }, 400, origin);
  if (whatsapp && !WA.test(whatsapp)) return json({ ok: false, error: "whatsapp" }, 400, origin);
  if (channel === "email" && !email) return json({ ok: false, error: "email" }, 400, origin);
  if (channel === "whatsapp" && !whatsapp) return json({ ok: false, error: "whatsapp" }, 400, origin);
  if (!bool(b.consent_store)) return json({ ok: false, error: "consent_required" }, 400, origin);
  if (ver === 2) {
    if (!email) return json({ ok: false, error: "email" }, 400, origin);
    if (!whatsapp) return json({ ok: false, error: "whatsapp" }, 400, origin);
    if (!bool(b.disclaimer_accepted)) return json({ ok: false, error: "disclaimer_required" }, 400, origin);
  }
  // Optional decision-style answers: exactly five, each 0 to 3. Anything else is ignored, so older pages still save.
  const sa = Array.isArray(b.style_answers) ? b.style_answers.map((n) => Number(n)) : [];
  const styleOk = sa.length === 5 && sa.every((n) => Number.isInteger(n) && n >= 0 && n <= 3);

  const p = {
    form_version: ver,
    is_test: !LIVE.has(origin),
    source: cap(b.source, 40) || "website_discovery",
    utm: typeof b.utm === "object" && b.utm ? b.utm : {},
    referrer: cap(b.referrer, 300),
    track, goal_area: goal,
    outcome: cap(b.outcome, 500), blocker: cap(b.blocker, 1000), scores,
    recommended_path: track === "business" || goal === "business" ? "growth_blueprint" : "personal",
    name: cap(b.name, 120), country: cap(b.country, 80), tz: cap(b.tz, 60), language: cap(b.language, 20),
    preferred_channel: channel, email, whatsapp,
    instagram: cap(b.instagram, 80), facebook: cap(b.facebook, 200),
    consent_store: true,
    disclaimer_accepted: bool(b.disclaimer_accepted),
    consent_report: ver === 2 && bool(b.consent_store),
    optin_email_insights: bool(b.optin_email_insights) && !!email,
    optin_whatsapp_insights: bool(b.optin_whatsapp_insights) && !!whatsapp,
    optin_app_launch: bool(b.optin_app_launch),
    optin_fit_contact: bool(b.optin_fit_contact),
    style_answers: styleOk ? sa : [],
    decision_style: styleOk ? styleOf(sa) : "",
  };

  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  if (!(await withinLimit(sb, req, "discovery", 10, 3600))) return json({ ok: false, error: "rate_limited" }, 429, origin);
  const { data, error } = await sb.rpc("funnel_save_discovery", { p });
  if (error) return json({ ok: false, error: "save_failed" }, 500, origin);
  if (data && data.ok === false) return json(data, 429, origin);
  return json(data, 200, origin);
});
