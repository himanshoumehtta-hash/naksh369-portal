// All settings come from environment variables set on the Cloud Run service (see README and deploy.sh).
const E = process.env;
export const CFG = {
  project: E.GCP_PROJECT || '',
  region: E.VERTEX_REGION || 'us-central1',
  model: E.LLM_MODEL || 'gemini-2.5-flash', // check the current Gemini model name in Vertex AI before deploying
  bucket: E.BUCKET || '',
  waPhoneId: E.WA_PHONE_NUMBER_ID || '',
  waToken: E.WA_ACCESS_TOKEN || '',
  waVerify: E.WA_VERIFY_TOKEN || '',
  waAppSecret: E.WA_APP_SECRET || '',
  graph: E.GRAPH_VERSION || 'v21.0', // check Meta's current Graph API version
  payProvider: E.PAY_PROVIDER || 'stripe', // 'stripe' (no touch) or 'manual' (you confirm by one Telegram tap)
  stripeKey: E.STRIPE_SECRET_KEY || '',
  stripeWebhookSecret: E.STRIPE_WEBHOOK_SECRET || '',
  publicUrl: E.PUBLIC_URL || '', // this service's https address, for Stripe return pages
  tgToken: E.TELEGRAM_BOT_TOKEN || '',
  tgChat: E.TELEGRAM_CHAT_ID || '',
  tgSecret: E.TELEGRAM_WEBHOOK_SECRET || '',
  cronToken: E.CRON_TOKEN || '',
  testMode: (E.TEST_MODE ?? 'true') !== 'false', // test mode: no message leaves, nothing is charged
  retentionDays: Number(E.RETENTION_DAYS || 30),
};

// Prices approved on 20 Dec 2026 (lib/currency.ts on the website). Stripe charges in the smallest unit.
export const TIERS = {
  ask: { name: 'Ask', words: '300 to 450', pdf: false },
  spark: { name: 'Spark', words: '1,000 to 1,400', pdf: true },
  blueprint: { name: 'Blueprint', words: '5,000 to 6,500', pdf: true },
};
export const PRICE = {
  AED: { ask: 19, spark: 35, blueprint: 149 }, USD: { ask: 5, spark: 9, blueprint: 39 }, GBP: { ask: 4, spark: 7, blueprint: 32 },
  EUR: { ask: 5, spark: 9, blueprint: 37 }, AUD: { ask: 8, spark: 14, blueprint: 60 }, SGD: { ask: 7, spark: 12, blueprint: 52 }, INR: { ask: 500, spark: 999, blueprint: 2499 },
};
export const CC_CUR = { AE: 'AED', IN: 'INR', GB: 'GBP', AU: 'AUD', SG: 'SGD', US: 'USD' };
export const EURO = new Set(['AT','BE','HR','CY','EE','FI','FR','DE','GR','IE','IT','LV','LT','LU','MT','NL','PT','SK','SI','ES']);
