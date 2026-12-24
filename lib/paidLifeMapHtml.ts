// Renders the paid Life Map Reading as one standalone HTML document (nine A4 pages when printed).
import type { PaidLifeMap } from './paidLifeMap';
import type { AreaCard } from './freeReport';
import { fmtDay } from './freeReport';
import { LIFEMAP_CSS } from './lifeMapCss';
import { escapeHtml as e } from './escape';
import { LESS_FAVOURABLE } from './reportText';

const ABBR: Record<string, string> = { Sun: 'Su', Moon: 'Mo', Mars: 'Ma', Mercury: 'Me', Jupiter: 'Ju', Venus: 'Ve', Saturn: 'Sa', Rahu: 'Ra', Ketu: 'Ke' };
const HOUSE_XY: [number, number][] = [[200, 108], [100, 50], [48, 100], [108, 200], [48, 300], [100, 352], [200, 300], [300, 352], [352, 300], [292, 200], [352, 100], [300, 50]];
const SIGN_XY: [number, number][] = [[200, 178], [100, 18], [18, 100], [178, 200], [18, 300], [100, 384], [200, 222], [300, 384], [382, 300], [222, 200], [382, 100], [300, 18]];
const pad = (n: number) => String(n).padStart(2, '0');

function d1Svg(d1: PaidLifeMap['d1']): string {
  const by: string[][] = Array.from({ length: 12 }, () => []);
  for (const p of d1.planets) if (p.sign >= 0) by[(p.sign - d1.firstSign + 12) % 12].push(ABBR[p.name] + (p.retro ? '(R)' : ''));
  if (d1.lagnaSign !== null) by[0].unshift('Asc');
  let s = `<svg viewBox="0 0 400 400" style="width:100%;max-width:300px;display:block;margin:0 auto;background:#fff" role="img" aria-label="Birth chart"><rect x="1" y="1" width="398" height="398" fill="none" stroke="#A97E2F" stroke-width="1.5"/><path d="M1 1 L399 399 M399 1 L1 399 M200 1 L399 200 L200 399 L1 200 Z" fill="none" stroke="#A97E2F"/>`;
  HOUSE_XY.forEach(([x, y], h) => {
    s += `<text x="${SIGN_XY[h][0]}" y="${SIGN_XY[h][1]}" text-anchor="middle" dominant-baseline="middle" font-size="12" fill="#5D6A6E" font-family="Inter,sans-serif">${((d1.firstSign + h) % 12) + 1}</text>`;
    by[h].forEach((t, i) => { s += `<text x="${x}" y="${y + (i - (by[h].length - 1) / 2) * 16}" text-anchor="middle" dominant-baseline="middle" font-size="14" font-weight="${t === 'Asc' ? 700 : 600}" fill="${t === 'Asc' ? '#A97E2F' : '#132A30'}" font-family="Inter,sans-serif">${e(t)}</text>`; });
  });
  return s + '</svg>';
}

const top = `<div class="top"><span>NAKSH369®</span><span>KNOW YOUR MOMENT®</span></div>`;
const head = (n: number, p: { kicker: string; title: string; sub: string }) => `${top}<div class="k">${pad(n)} / ${e(p.kicker)}</div><h2>${e(p.title)}</h2><p class="sub">${e(p.sub)}</p>`;
const foot = (n: number, who: string) => `<div class="foot"><span>NAKSH369® / LIFE MAP READING FOR ${e(who.toUpperCase())}</span><b>${pad(n)} / 09</b></div>`;
const area = (n: number, a: AreaCard) => `<div class="card"><div class="k">${pad(n)} / ${e(a.label)}</div><h3>${e(a.headline)}</h3><p>${e(a.text)}</p><div class="k">Your opportunity</div><p class="opp">${e(a.opportunity)}</p><div class="k">One positive step</div><p style="margin:0">${e(a.step)}</p></div>`;
const page = (n: number, who: string, body: string) => `<section class="pg in">${body}${foot(n, who)}</section>`;
const table = (heads: string[], rows: string[][], mark?: (i: number) => boolean) =>
  `<table class="t"><thead><tr>${heads.map(h => `<th>${e(h)}</th>`).join('')}</tr></thead><tbody>${rows.map((r, i) => `<tr${mark?.(i) ? ' class="hi"' : ''}>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const EXTRA_CSS = `
#glm .card{padding:18px 22px;margin:0 0 12px}#glm .card p{font-size:14.5px}#glm .card h3{font-size:22px}
#glm table.t{width:100%;border-collapse:collapse;font-size:13.5px;background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;margin:0 0 16px}
#glm table.t th{text-align:left;font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;color:#7A5A1E;background:var(--sand);padding:9px 10px}
#glm table.t td{padding:9px 10px;border-top:1px solid var(--line);vertical-align:top}
#glm table.t tr.hi td{background:#FBF2DF}
#glm .two{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:16px;align-items:start}
@media print{#glm .pg.in{padding:14mm 14mm 22mm}}`;

export function renderPaidLifeMap(r: PaidLifeMap): string {
  const who = r.name || 'you';
  const P = r.paidPages;
  const winText = (w: { label: string; from: string; age: number; now: boolean }) => (w.now ? `Now (${e(w.label)})` : `${e(fmtDay(w.from))}, age ${w.age} (${e(w.label)})`);

  const cover = `<section class="pg"><div class="cover">
    <svg class="wheel" viewBox="0 0 340 340" aria-hidden="true"><g fill="none" stroke="#5E7378" stroke-width="0.8"><circle cx="170" cy="170" r="165"/><circle cx="170" cy="170" r="128"/><circle cx="170" cy="170" r="82"/>${Array.from({ length: 48 }, (_, i) => { const a = (i * 7.5 * Math.PI) / 180; return `<line x1="${(170 + 82 * Math.cos(a)).toFixed(1)}" y1="${(170 + 82 * Math.sin(a)).toFixed(1)}" x2="${(170 + 165 * Math.cos(a)).toFixed(1)}" y2="${(170 + 165 * Math.sin(a)).toFixed(1)}"/>`; }).join('')}</g><circle cx="170" cy="170" r="104" fill="none" stroke="#D9B46A" stroke-width="2"/></svg>
    <div class="k">JAI GANESH / NAKSH369®</div><div class="tag">Know Your Moment®</div>
    <h1>Your Life Map<br>Reading</h1>
    <p class="lede">Your personal guide to your strengths, your best years and the chapters you can build next.</p><hr></div>
    <div class="who"><div class="k">Prepared especially for</div><h2>${e(r.name || 'You')}</h2><p style="color:var(--mute)">Your Life Map for the decade ahead</p>
    <div class="facts"><div><div class="k">Birth date</div><b>${e(r.birth.date)}</b></div><div><div class="k">Local time</div><b>${e(r.birth.time)}</b></div><div><div class="k">Birthplace</div><b>${e(r.birth.place)}</b></div></div>
    <div class="msg"><div class="k">A message for you</div><p style="margin:0">${e(r.message)}</p></div>
    ${r.cautions.map(c => `<p class="note">${e(c)}</p>`).join('')}
    <p class="note">Positive Vedic reflections and practical suggestions. A personal guide, not a promise of future events.</p></div>${foot(1, who)}</section>`;

  const p2 = page(2, who, `${head(1, P.personal)}
    <div class="box"><div class="k">Your central theme</div><h3>${e(r.theme.headline)}</h3><p style="margin:0">${e(r.theme.text)}</p></div>
    <div class="two"><div>${r.cards.map((c, i) => `<div class="card"><div class="k">${pad(i + 1)} / ${e(c.label)}</div><h4>${e(c.headline)}</h4><p style="margin:0">${e(c.text)}</p></div>`).join('')}</div>
    <div><div class="card"><div class="k">Your birth chart</div>${d1Svg(r.d1)}<p class="note" style="text-align:center;margin-top:8px">Numbers are signs: 1 Aries to 12 Pisces.</p></div>
    <div class="box"><div class="k">Your intention for the year ahead</div><p style="margin:0">${e(r.intention)}</p></div></div></div>`);

  const qArea = r.question.areaId ? r.areas[r.question.areaId] : null;
  const p3 = page(3, who, `${head(2, P.question)}
    <div class="box"><div class="k">Your question</div>${r.question.text ? `<h4>“${e(r.question.text)}”</h4>` : ''}<p style="margin:0">${e(r.question.intro)}</p></div>
    ${qArea ? `<div class="gold"><div class="k">What your chart shows</div><p>${e(qArea.text)}</p><p style="margin:0">${e(qArea.opportunity)}</p></div>` : ''}
    <div class="k">Your best years for every area</div>
    ${table(['Area', 'First window', 'Next window'], r.bestYears.map(b => [`<b>${e(b.label)}</b>`, b.windows[0] ? winText(b.windows[0]) : 'Preparation and reflection', b.windows[1] ? winText(b.windows[1]) : '']), i => r.bestYears[i].id === r.question.areaId)}`);

  const p4 = page(4, who, `${head(3, P.work)}${area(1, r.areas.career)}${area(2, r.areas.professional)}${area(3, r.areas.business)}`);
  const p5 = page(5, who, `${head(4, P.home)}${area(4, r.areas.wealth)}${area(5, r.areas.marriage)}${area(6, r.areas.family)}`);
  const p6 = page(6, who, `${head(5, P.joy)}${area(7, r.areas.happiness)}${area(8, r.areas.health)}${area(9, r.areas.education)}`);

  const p7 = page(7, who, `${head(6, P.golden)}
    <div class="gold"><div class="k">★ Your golden period</div><p style="margin:0">${e(r.goldenLine)}</p></div>
    ${table(['When', 'Age', 'Chapter', 'Favours'], r.decade.map(d => [`${e(d.dates)}${d.now ? '<br><b>Now</b>' : ''}`, e(d.ages), `<b>${e(d.headline)}</b><br>${e(d.label)}${d.golden ? ' <span class="badge">GOLDEN</span>' : ''}`, e(d.areas.join(', ') || 'Preparation and reflection')]), i => r.decade[i].golden)}
    <p class="note" style="margin:-6px 0 14px">Where a row says preparation and reflection: ${e(LESS_FAVOURABLE)}</p>
    <div class="box"><div class="k">${e(r.goldenNote.title)}</div><p style="margin:0">${e(r.goldenNote.text)}</p></div>`);

  const p8 = page(8, who, `${head(7, P.year)}
    ${table(['When', 'Theme', 'A good time to'], r.months.map(m => [e(m.dates), `<b>${e(m.headline)}</b><br>${e(m.lord)}`, e(m.lean)]))}
    <div class="gold"><div class="k">Your Activation Stack for this season</div>
      <p><b>Every day:</b> ${e(r.activation.daily)}</p><p><b>Every week:</b> ${e(r.activation.weekly)}</p><p style="margin:0"><b>This season:</b> ${e(r.activation.season)}</p></div>`);

  const n = r.numbers2;
  const p9 = page(9, who, `${head(8, P.numbers)}
    <div class="two"><div class="card"><div class="k">Life path</div><div style="font:400 40px 'Playfair Display',serif;color:var(--gold)">${n.lifePath}</div><p style="margin:0">${e(n.lifePathText)}</p></div>
    <div class="card"><div class="k">Birthday number</div><div style="font:400 40px 'Playfair Display',serif;color:var(--gold)">${n.birthday}</div><p style="margin:0">${e(n.birthdayText)}</p></div></div>
    ${table(['Year', 'Personal year', 'What it brings'], n.years.map(y => [String(y.year), String(y.n), e(y.text)]))}
    <div class="two">${r.next.map(x => `<div class="card"><div class="k">${e(x.when)}</div><h4>${e(x.title)}</h4><p style="margin:0">${e(x.text)}</p></div>`).join('')}</div>
    <div class="quote"><p>${e(r.quote)}</p><span>NAKSH369® / KNOW YOUR MOMENT®</span></div>
    <div class="box"><div class="k">${e(r.paidCta.title)}</div><p>${e(r.paidCta.session)}</p><p style="margin:0">${e(r.paidCta.growth)}</p></div>
    <p style="font:400 20px 'Playfair Display',serif;margin:14px 0 0">Himanshou Mehtta</p><p class="note" style="margin-top:0">Life &amp; Growth Strategist · Student of Vedic Astrology</p>
    <p class="note">${e(r.about)} Prepared privately for ${e(who)} by the ${e(r.engine)} | naksh369.com</p>
    <p class="note" style="margin-top:4px">${e(r.disclaimer.slice(2).join(' '))}</p>`);

  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>NAKSH369 Life Map Reading · ${e(who)}</title>
<style>body{margin:0;background:#EFE8DA}main{max-width:840px;margin:0 auto;padding:20px 12px}.pbtn{display:block;margin:0 auto 16px;background:#132A30;color:#fff;border:0;border-radius:8px;padding:12px 22px;font:600 14px Inter,sans-serif;cursor:pointer}@media print{body{background:#fff}main{padding:0;max-width:none}.pbtn{display:none}}</style>
<style>${LIFEMAP_CSS}${EXTRA_CSS}</style></head><body><main><button class="pbtn" onclick="window.print()">Download PDF</button><div id="glm">${cover}${p2}${p3}${p4}${p5}${p6}${p7}${p8}${p9}</div></main></body></html>`;
}
