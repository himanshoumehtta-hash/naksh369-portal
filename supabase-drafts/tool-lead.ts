// NAKSH369 free tools (/tools): saves a visitor's answers, contact details and consent before the full result or the planner opens.
// The area scores and the area to work on first are worked out here from the answers, not taken from the browser.
// Nothing is sent to the visitor from here: the email and WhatsApp copies are marked "queued" until a sender is set up.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const LIVE = new Set(["https://naksh369.com", "https://www.naksh369.com", "https://main--naksh369.netlify.app"]);
const PREVIEW = /^https:\/\/deploy-preview-\d+--naksh369\.netlify\.app$/;
const okOrigin = (o: string) => LIVE.has(o) || PREVIEW.test(o);
const cap = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const bool = (v: unknown) => v === true;
const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const WA = /^\+\d{7,15}$/;

// Same areas and question order as lib/freeTools.ts on the site (two statements per area).
const TOOL_AREAS: Record<string, [string, string][]> = {
  business_growth: [["leads", "Lead generation"], ["conversion", "Conversion"], ["positioning", "Positioning"], ["productivity", "Productivity"], ["execution", "Execution"]],
  career_scorecard: [["clarity", "Clarity"], ["skills", "Skills"], ["visibility", "Visibility"], ["network", "Network"], ["readiness", "Readiness"]],
  ai_sales_readiness: [["data", "Customer data"], ["process", "Sales process"], ["content", "Content and outreach"], ["followup", "Follow-up and automation"], ["safety", "Safe use of AI"]],
};
const TOOLS = new Set([...Object.keys(TOOL_AREAS), "planner_2027"]);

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

// Per-visitor limit: only a one-way hash of the IP address is used. Fails open so lead capture never breaks on it.
async function withinLimit(sb: any, req: Request): Promise<boolean> {
  try {
    const ip = (req.headers.get("cf-connecting-ip") || (req.headers.get("x-forwarded-for") || "").split(",")[0] || "").trim();
    if (!ip) return true;
    const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("tools|" + ip));
    const key = [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, "0")).join("");
    const { data, error } = await sb.rpc("funnel_rate_ok", { p_kind: "tools", p_key: key, p_limit: 15, p_seconds: 3600 });
    return error ? true : data !== false;
  } catch { return true; }
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405, origin);
  if (!okOrigin(origin)) return json({ ok: false, error: "origin" }, 403, origin);
  const raw = await req.text();
  if (raw.length > 6000) return json({ ok: false, error: "too_large" }, 413, origin);
  let b: Record<string, unknown>;
  try { b = JSON.parse(raw); } catch { return json({ ok: false, error: "bad_json" }, 400, origin); }
  // Honeypot: answered without an id, so the page does not open the result.
  if (cap(b.company, 50)) return json({ ok: true }, 200, origin);

  const tool = cap(b.tool, 30);
  if (!TOOLS.has(tool)) return json({ ok: false, error: "tool" }, 400, origin);
  const name = cap(b.name, 120);
  const email = cap(b.email, 200).toLowerCase();
  const whatsapp = "+" + cap(b.whatsapp, 30).replace(/[^\d]/g, "");
  if (!name) return json({ ok: false, error: "name" }, 400, origin);
  if (!cap(b.country, 80)) return json({ ok: false, error: "country" }, 400, origin);
  if (!EMAIL.test(email)) return json({ ok: false, error: "email" }, 400, origin);
  if (!WA.test(whatsapp)) return json({ ok: false, error: "whatsapp" }, 400, origin);
  if (!bool(b.consent)) return json({ ok: false, error: "consent_required" }, 400, origin);
  if (!bool(b.disclaimer_accepted)) return json({ ok: false, error: "disclaimer_required" }, 400, origin);

  let answers: number[] = [];
  let scores: Record<string, number> | null = null;
  let focus = "";
  const areas = TOOL_AREAS[tool];
  if (areas) {
    answers = Array.isArray(b.answers) ? b.answers.map((n) => Number(n)) : [];
    if (answers.length !== areas.length * 2 || answers.some((n) => !Number.isInteger(n) || n < 1 || n > 5)) return json({ ok: false, error: "answers" }, 400, origin);
    scores = {};
    let low = Infinity;
    areas.forEach(([key, label], i) => {
      const s = Math.round(((answers[i * 2] + answers[i * 2 + 1]) / 2) * 20);
      scores![key] = s;
      if (s < low) { low = s; focus = label; }
    });
  }

  const p = {
    is_test: !LIVE.has(origin), tool, answers, scores, focus_area: focus,
    name, country: cap(b.country, 80), email, whatsapp,
    disclaimer_accepted: true, optin_fit_contact: bool(b.optin_fit_contact), optin_email_insights: bool(b.optin_email_insights),
    utm: typeof b.utm === "object" && b.utm ? b.utm : {}, referrer: cap(b.referrer, 300),
  };
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  if (!(await withinLimit(sb, req))) return json({ ok: false, error: "rate_limited" }, 429, origin);
  const { data, error } = await sb.rpc("funnel_save_tool_lead", { p });
  if (error) return json({ ok: false, error: "save_failed" }, 500, origin);
  if (data && data.ok === false) return json(data, 429, origin);
  return json(data, 200, origin);
});
