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

// Prices approved on 22 Dec 2026 ("Far below Align27") (lib/currency.ts on the website). Stripe charges in the smallest unit.
export const TIERS = {
  ask: { name: 'Ask', words: '300 to 450', pdf: false },
  spark: { name: 'Spark', words: '1,000 to 1,400', pdf: true },
  blueprint: { name: 'Blueprint', words: '5,000 to 6,500', pdf: true },
};
export const PRICE = {
  AED: { ask: 9, spark: 25, blueprint: 69 }, USD: { ask: 2.49, spark: 6.99, blueprint: 18.99 }, GBP: { ask: 1.99, spark: 5.49, blueprint: 14.99 },
  EUR: { ask: 2.29, spark: 6.49, blueprint: 17.99 }, AUD: { ask: 3.99, spark: 10.99, blueprint: 28.99 }, SGD: { ask: 3.29, spark: 8.99, blueprint: 24.99 }, INR: { ask: 199, spark: 499, blueprint: 1499 },
};
export const CC_CUR = { AE: 'AED', IN: 'INR', GB: 'GBP', AU: 'AUD', SG: 'SGD', US: 'USD' };
export const EURO = new Set(['AT','BE','HR','CY','EE','FI','FR','DE','GR','IE','IT','LV','LT','LU','MT','NL','PT','SK','SI','ES']);
