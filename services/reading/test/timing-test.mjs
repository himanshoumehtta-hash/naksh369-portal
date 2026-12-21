// Muhurat and car numerology: pure rules, order parsing and a full fake-Gemini flow.
// Usage (after npm install): node test/timing-test.mjs
import assert from 'node:assert/strict';
process.env.TEST_MODE = 'true'; process.env.PAY_PROVIDER = 'stripe';
const M = await import('../src/muhurat.mjs');
const { parseOrder } = await import('../src/order.mjs');
const { check } = await import('../src/guard.mjs');

// Tara bala: same nakshatra is Janma (1); 3rd, 5th, 7th are avoided, and the cycle repeats every 9
assert.equal(M.tara(0, 0), 1); assert.equal(M.tara(0, 2), 3); assert.equal(M.taraOk(0, 2), false); assert.equal(M.taraOk(0, 11), false); assert.equal(M.taraOk(26, 1), false); assert.equal(M.taraOk(0, 1), true);
// Chandra bala: 6th, 8th, 12th from the birth Moon sign are avoided
assert.equal(M.chandraOk(0, 5), false); assert.equal(M.chandraOk(0, 7), false); assert.equal(M.chandraOk(0, 11), false); assert.equal(M.chandraOk(3, 3), true);
assert.equal(M.tithiName(1), 'Shukla Pratipada'); assert.equal(M.tithiName(15), 'Shukla Purnima'); assert.equal(M.tithiName(30), 'Krishna Amavasya'); assert.equal(M.tithiName(19), 'Krishna Chaturthi');
assert.equal(M.plateRoot('MH 02 AB 1234'), 3); assert.equal(M.plateRoot('Dubai T 55555'), 7); assert.equal(M.plateRoot('ABC'), null);
console.log('rules ok');

const dubai = { name: 'Dubai', cc: 'AE', lat: 25.2, lon: 55.27, tz: 'Asia/Dubai' };
const y = new Date().getUTCFullYear() + 1;
const res = M.findWindows('property', { y, m: 1, d: 5 }, { y, m: 2, d: 20 }, dubai, [{ nak: 3, moonSign: 1 }]);
assert.ok(res.windows.length > 0, 'windows found');
for (const w of res.windows) {
  assert.ok(['Monday', 'Wednesday', 'Thursday', 'Friday'].includes(w.weekday), 'weekday ' + w.weekday);
  assert.ok(M.PURPOSES.property.nak.has(['Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta', 'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati'].indexOf(w.nakshatra)));
  assert.ok(!/Chaturthi|Navami|Chaturdashi|Amavasya/.test(w.tithi), 'tithi ' + w.tithi);
  assert.ok(w.from >= '09:00' && w.to <= '17:00', w.from + '-' + w.to);
}
console.log('property windows ok:', res.windows.map(w => `${w.date} ${w.from}-${w.to} ${w.nakshatra}`).join(' | '));
const iv = M.findWindows('interview', { y, m: 3, d: 10 }, { y, m: 3, d: 10 }, dubai, [{ nak: 3, moonSign: 1 }]);
console.log('interview (one fixed day):', iv.windows.length, iv.windows.map(w => `${w.from}-${w.to} ${w.goodHoras.join('/')}`).join(' | ') || 'none, ' + JSON.stringify(iv.skipped));

const consent = '*Consent:* Terms and Conditions, Legal Disclaimer and Privacy Policy (version 21 Dec 2026): read, agreed to and accepted on naksh369.com at 2026-12-21 15:00 UTC';
const muh = `*NAKSH369 · Spark · Muhurat: marriage*\n\n*Name:* Test Client\n*DOB:* 03/10/1980\n*Time:* 01:53\n*Place:* Mumbai, India\n*Partner:* Asha\n*Partner DOB:* 12/04/1985\n*Partner time:* not known\n*Partner place:* Mumbai, India\n*From:* 05/01/${y}\n*To:* 20/03/${y}\n*Event place:* Dubai, UAE\n\n${consent}`;
const o = parseOrder(muh);
assert.equal(o.type, 'muhurat'); assert.equal(o.purpose, 'marriage'); assert.deepEqual(o.errors, []); assert.equal(o.partner.tob, ''); assert.equal(o.eventPlace, 'Dubai, UAE');
assert.ok(parseOrder(muh.replace(/\*To:\*[^\n]*/, `*To:* 20/12/${y}`)).errors.some(e => /90 days/.test(e)));
assert.ok(parseOrder(muh.replace(/\*Partner DOB:\*[^\n]*\n/, '')).errors.some(e => /partner/.test(e)));
const car = parseOrder(`*NAKSH369 · Spark · Car numerology*\n\n*Name:* Test Client\n*DOB:* 03/10/1980\n*Time:* 01:53\n*Place:* Mumbai, India\n*Plates:* MH 02 AB 1234, Dubai T 55555\n*From:* 05/01/${y}\n*To:* 31/01/${y}\n\n${consent}`);
assert.equal(car.type, 'car'); assert.deepEqual(car.plates, ['MH 02 AB 1234', 'Dubai T 55555']); assert.deepEqual(car.errors, []);
const carNoDates = parseOrder(`*NAKSH369 · Spark · Car numerology*\n\n*Name:* T\n*DOB:* 03/10/1980\n*Time:* not known\n*Place:* Mumbai, India\n\n${consent}`);
assert.deepEqual(carNoDates.errors, []);
console.log('order parsing ok');

const cn = M.carNumerology(car, dubai);
assert.equal(cn.birthNumber, 3); assert.equal(cn.destinyNumber, 4); // 3 Oct 1980: 3, and 0+3+1+0+1+9+8+0 = 22 -> 4
console.log('car numerology ok: plates', cn.plates.map(p => `${p.plate}=${p.root} ${p.verdict}`).join(', '), '| delivery', cn.delivery.windows.length);

// The safety check rejects a date the engine did not give
const ok = { title: 't', sections: [{ heading: 'h', body: 'The chart suggests 05/01/2027 suits the move. '.repeat(15) + 'This report was written by the NAKSH369 AI system for personal reflection.' }], allowedDates: ['05/01/2027'] };
assert.equal(check(ok).ok, true);
assert.ok(check({ ...ok, allowedDates: ['06/01/2027'] }).problems.some(p => /not from the engine/.test(p)));
console.log('date guard ok');

// Full flow with fake Gemini that echoes the first engine date
const srv = await import('../src/server.mjs'); const S = await import('../src/store.mjs'); const WA = await import('../src/wa.mjs');
const realFetch = globalThis.fetch;
globalThis.fetch = async (url, init) => {
  if (String(url).includes('metadata.google.internal')) return new Response(JSON.stringify({ access_token: 't', expires_in: 3600 }));
  if (String(url).includes('aiplatform.googleapis.com')) {
    const prompt = JSON.parse(init.body).contents[0].parts[0].text;
    assert.ok(/Engine results/.test(prompt));
    const d = (prompt.match(/\d{2}\/\d{2}\/\d{4}/g) || []).find(x => !x.startsWith('03/10') && !x.startsWith('12/04')) || '';
    const body = `The engine found ${d || 'no window'}. `.repeat(20) + 'A muhurat is a traditional aid, not a promise. This report was written by the NAKSH369 AI system for personal reflection.';
    return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: JSON.stringify({ title: 'Your muhurat', sections: [{ heading: 'Dates', body }] }) }] } }] }));
  }
  return realFetch(url, init);
};
await srv.onWhatsApp({ id: 't1', from: '971501234567', type: 'text', text: { body: muh } });
const keys = await S.list('orders/'); const ord = await S.load(keys.at(-1));
assert.equal(ord.state, 'awaiting_payment'); assert.ok(WA.sent.at(-1).text.body.includes('Muhurat report for marriage'));
await srv.fulfil(ord.id);
const done = await S.load(`orders/${ord.id}.json`);
assert.equal(done.state, 'delivered', JSON.stringify(done.problems));
console.log('marriage muhurat flow ok: order -> payment -> engine windows -> AI write-up -> date check -> PDF delivered');
