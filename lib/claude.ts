import { lifePathDescriptions } from './numerology';
import { fetchAstrologyChart, type AstrologyChart } from './astrology';
import { escapeHtml } from '@/lib/escape';

export interface BlueprintInput {
  name: string;
  dob: string;
  birthTime?: string;
  birthPlace: string;
  birthLat?: number | null;
  birthLng?: number | null;
  birthTz?: string | null;
  gender: string;
  lifePathNumber: number;
  birthdayNumber: number;
  personalYear: number;
  questions?: string;
  readingType: string;
}

export async function generateBlueprintWithClaude(input: BlueprintInput): Promise<string> {
  const lifePathDesc = lifePathDescriptions[input.lifePathNumber] || 'A unique soul path';
  const currentYear = new Date().getFullYear();

  // Chart from NAKSH369's own KP engine. Errors are not hidden: the admin sees them and the reading is not delivered.
  const chart = await fetchAstrologyChart({
    name: input.name,
    dob: input.dob,
    birthTime: input.birthTime,
    birthPlace: input.birthPlace,
    lat: input.birthLat ?? null,
    lng: input.birthLng ?? null,
    tz: input.birthTz ?? null,
  });
  const b = chart.blueprint;

  let html = `<div class="blueprint">`;
  html += `<h2>Life Map Reading for ${escapeHtml(input.name)}</h2>`;
  html += `<p><strong>Date of Birth:</strong> ${escapeHtml(input.dob)} | <strong>Time:</strong> ${escapeHtml(chart.timeKnown ? input.birthTime! : 'Not provided')} | <strong>Place:</strong> ${escapeHtml(chart.place.name)} (${chart.place.lat.toFixed(3)}, ${chart.place.lng.toFixed(3)}; time zone ${escapeHtml(chart.place.tz)}, UTC${escapeHtml(b.input?.utcOffset || '')})</p>`;

  // 1. Numerology
  html += `<h2>1. Numerology Profile</h2>`;
  html += `<p><strong>Life Path Number ${input.lifePathNumber}:</strong> ${lifePathDesc}</p>`;
  html += `<ul>`;
  html += `<li><strong>Birthday Number:</strong> ${input.birthdayNumber}</li>`;
  html += `<li><strong>Personal Year ${currentYear}:</strong> ${input.personalYear}</li>`;
  html += `</ul>`;

  html += chartHtml(chart);

  // Questions
  if (input.questions) {
    html += `<h2>Your Questions</h2><p><em>"${escapeHtml(input.questions)}"</em></p>`;
    html += `<p>These areas can be explored through the planetary positions and dasha periods above.</p>`;
  }

  html += `<h2>Activation Recommendations</h2><ul>`;
  html += `<li><strong>Personal Year ${input.personalYear}:</strong> Focus on its core themes</li>`;
  html += `<li><strong>Life Path ${input.lifePathNumber}:</strong> Align actions with your nature</li>`;
  html += `</ul>`;
  html += `<p style="margin-top:20px;font-style:italic;">For spiritual guidance and reflection only. Not professional advice. Prepared by NAKSH369 with its own KP chart engine (Placidus houses, KP ayanamsa; Vimshottari dasha with Lahiri ayanamsa).</p>`;
  html += `</div>`;
  return html;
}

const e = (v: unknown) => escapeHtml(String(v ?? ''));
const fmt = (iso: string) => { const [y, m, d] = String(iso).split('-'); return d ? `${d}/${m}/${y}` : e(iso); };

/** The chart part of the Life Map Reading, from the engine's blueprint. Facts only: no interpretation is added here. */
function chartHtml(chart: AstrologyChart): string {
  const b = chart.blueprint, L = b.luminaries || {}, moon = L.moon || {}, sun = L.sun || {};
  let h = '';
  if (b.provisional || (b.warnings || []).length) {
    h += `<div class="blueprint-note"><p><strong>${b.provisional ? 'Provisional chart.' : 'Note.'}</strong></p><ul>`;
    for (const w of b.warnings || []) h += `<li>${e(w)}</li>`;
    h += `</ul></div>`;
  }

  h += `<h2>2. Your Vedic Birth Profile</h2><ul>`;
  if (chart.timeKnown && b.lagna) h += `<li><strong>Ascendant (Lagna):</strong> ${e(b.lagna.sign)} ${e(b.lagna.dms)}, ${e(b.lagna.nakshatra)} pada ${e(b.lagna.pada)} (sign lord ${e(b.lagna.signLord)}, star lord ${e(b.lagna.starLord)}, sub lord ${e(b.lagna.subLord)})</li>`;
  h += `<li><strong>Moon Sign (Rashi):</strong> ${e(moon.sign)} ${e(moon.dms)}</li>`;
  h += `<li><strong>Janma Nakshatra:</strong> ${e(moon.nakshatra)} pada ${e(moon.pada)} (star lord ${e(moon.starLord)}, sub lord ${e(moon.subLord)})</li>`;
  h += `<li><strong>Sun:</strong> ${e(sun.sign)} ${e(sun.dms)}, ${e(sun.nakshatra)} pada ${e(sun.pada)}</li>`;
  if (L.tithi) h += `<li><strong>Tithi:</strong> ${e(L.tithi.paksha)} ${e(L.tithi.name)}</li>`;
  if (L.yoga) h += `<li><strong>Yoga:</strong> ${e(L.yoga)}</li>`;
  if (L.karana) h += `<li><strong>Karana:</strong> ${e(L.karana)}</li>`;
  h += `</ul>`;

  h += `<h2>3. Planetary Positions (D1)</h2>`;
  h += `<table class="blueprint-table"><thead><tr><th>Planet</th><th>Sign</th><th>Degree</th>${chart.timeKnown ? '<th>House</th>' : ''}<th>Nakshatra</th><th>Star lord</th><th>Sub lord</th></tr></thead><tbody>`;
  for (const p of b.planets || []) {
    const retro = p.retrograde && p.name !== 'Rahu' && p.name !== 'Ketu' ? ' (R)' : '';
    h += `<tr><td>${e(p.name)}${retro}</td><td>${e(p.sign)}</td><td>${e(p.dms)}</td>${chart.timeKnown ? `<td>${e(p.house)}</td>` : ''}<td>${e(p.nakshatra)} ${e(p.pada)}</td><td>${e(p.starLord)}</td><td>${e(p.subLord)}</td></tr>`;
  }
  h += `</tbody></table>`;

  if (chart.timeKnown && (b.keyCuspSubLords || []).length) {
    h += `<h2>4. Key Cusp Sub Lords (KP)</h2><ul>`;
    for (const c of b.keyCuspSubLords) h += `<li><strong>Cusp ${e(c.cusp)} (${e(c.about)}):</strong> sub lord ${e(c.subLord)}, signifies houses ${e((c.signifies || []).join(', ') || 'none')}</li>`;
    h += `</ul>`;
  }

  const d = b.dasha || {}, run = d.running || {};
  h += `<h2>${chart.timeKnown ? '5' : '4'}. Vimshottari Dasha</h2><ul>`;
  if (d.balanceAtBirth) h += `<li><strong>Balance at birth:</strong> ${e(d.birthLord)} ${e(d.balanceAtBirth.y)}y ${e(d.balanceAtBirth.m)}m ${e(d.balanceAtBirth.d)}d</li>`;
  const row = (label: string, p: any) => p ? `<li><strong>${label}:</strong> ${e(p.lord)} (${fmt(p.from)} to ${fmt(p.to)})</li>` : '';
  h += row('Mahadasha now', run.mahadasha) + row('Antardasha now', run.antardasha) + row('Pratyantardasha now', run.pratyantardasha);
  h += `</ul>`;
  if (!chart.timeKnown) h += `<p><em>Birth time was not given, so the Lagna, houses and cusp sub lords are left out, and the dasha dates are from the Moon at noon. They can shift if the birth time is found.</em></p>`;
  return h;
}
