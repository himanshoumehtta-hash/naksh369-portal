// Telegram alerts to you, only when something needs you (a held reading or a manual payment to confirm).
import { CFG } from './config.mjs';
export const alerts = [];
export async function alertOwner(text, buttons) {
  alerts.push({ text, buttons });
  if (CFG.testMode || !CFG.tgToken) { console.log('[alert]', text); return; }
  await fetch(`https://api.telegram.org/bot${CFG.tgToken}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: CFG.tgChat, text, reply_markup: buttons ? { inline_keyboard: [buttons] } : undefined }) });
}
