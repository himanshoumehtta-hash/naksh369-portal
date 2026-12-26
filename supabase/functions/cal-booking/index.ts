// NAKSH369 free fit call: Cal.com webhook -> private funnel.cal_bookings (and funnel.bookings for fit-call applications).
// Security: every request must carry a valid x-cal-signature-256 HMAC-SHA256 of the raw body, made with the secret
// CAL_WEBHOOK_SECRET (set in Supabase Edge Function secrets and in the Cal.com webhook, never in the repo).
// With no secret set, every request is refused. Only the answers listed in KEEP are stored; no birth details.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const TRIGGERS = new Set(["BOOKING_CREATED", "BOOKING_RESCHEDULED", "BOOKING_CANCELLED", "BOOKING_REJECTED", "MEETING_ENDED", "BOOKING_NO_SHOW_UPDATED"]);
const KEEP = ["role", "decision", "timeline", "country"]; // booking-question identifiers worth keeping
const cap = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const res = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

async function hmacHex(secret: string, body: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body)));
  return Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join("");
}
function sameText(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return res(405, { ok: false });
  const secret = Deno.env.get("CAL_WEBHOOK_SECRET") ?? "";
  if (secret.length < 24) return res(503, { ok: false, error: "not_configured" });
  const raw = await req.text();
  if (raw.length > 100_000) return res(413, { ok: false });
  const given = (req.headers.get("x-cal-signature-256") ?? "").trim().toLowerCase();
  if (!given || !sameText(given, await hmacHex(secret, raw))) return res(401, { ok: false });

  let e: Record<string, any>;
  try { e = JSON.parse(raw); } catch { return res(400, { ok: false }); }
  const trigger = cap(e.triggerEvent, 40);
  if (trigger === "PING") return res(200, { ok: true });
  if (!TRIGGERS.has(trigger)) return res(200, { ok: true, ignored: true });

  const p = e.payload ?? {};
  const att = Array.isArray(p.attendees) ? p.attendees[0] ?? {} : {};
  const r = p.responses ?? {};
  const val = (k: string) => { const x = r?.[k]; return cap(typeof x === "object" && x ? x.value : x, 500); };
  const answers: Record<string, string> = {};
  for (const k of KEEP) { const v = val(k); if (v) answers[k] = v; }
  const meta = p.metadata ?? {};

  const row = {
    cal_uid: cap(p.uid, 100), reschedule_uid: cap(p.rescheduleUid ?? p.fromReschedule, 100), trigger,
    starts_at: cap(p.startTime, 40), ends_at: cap(p.endTime, 40),
    name: cap(att.name, 120) || val("name"), email: cap(att.email, 200) || val("email"), tz: cap(att.timeZone, 60),
    ref: cap(meta.ref, 40) || val("ref"), source: cap(meta.source, 20), answers,
  };
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const { data, error } = await sb.rpc("funnel_save_cal_booking", { p: row });
  if (error) return res(500, { ok: false, error: "save_failed" });
  return res(200, data ?? { ok: true });
});
