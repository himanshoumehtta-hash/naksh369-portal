'use client';
// NAKSH369 Private Advisory page: the homepage (no market) and the five market pages.
// Structure follows positioning first, then who it is for, method, offers, proof, process, FAQ and one call to action.
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { detectCurrency } from '@/lib/currency';
import { LANGS } from '@/lib/i18n';
import { PRICES } from '@/lib/currency';
import { FAQ } from '@/lib/premium';
import ConsentCheck from '@/components/ConsentCheck';
import LegalLinks from '@/components/LegalLinks';
import { consentLine, nowUtc } from '@/components/PaymentDisclaimer';
import {
  PCURS, type PCur, type Market, toPCur, price, OFFERS, COUPLES, MARKETS, EXAMPLES, PROOF, ABOUT, STEPS, BOUNDS, WA_NUMBER, PRICE, FORMULA, SEGMENTS, FORMULA_LIMIT,
} from '@/lib/premium';

function Dial() {
  const ticks = Array.from({ length: 27 }, (_, i) => i * (360 / 27));
  const houses = Array.from({ length: 12 }, (_, i) => i * 30);
  const arc = (r: number, a0: number, a1: number) => {
    const p = (a: number) => [200 + r * Math.cos((a - 90) * Math.PI / 180), 200 + r * Math.sin((a - 90) * Math.PI / 180)];
    const [x0, y0] = p(a0), [x1, y1] = p(a1);
    return `M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  };
  const lab = (r: number, a: number) => [200 + r * Math.cos((a - 90) * Math.PI / 180), 200 + r * Math.sin((a - 90) * Math.PI / 180)];
  const marks: [number, number, string][] = [[300, 350, 'Reflect'], [20, 80, 'Decide'], [110, 170, 'Act']];
  return (
    <svg className="pv-dial" viewBox="0 0 400 400" role="img" aria-label="A birth chart wheel with three marked windows: reflect, decide and act">
      <circle cx="200" cy="200" r="188" fill="none" stroke="currentColor" strokeOpacity=".35" />
      <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeOpacity=".25" />
      <circle cx="200" cy="200" r="70" fill="none" stroke="currentColor" strokeOpacity=".35" />
      {houses.map(a => { const [x0, y0] = lab(70, a), [x1, y1] = lab(150, a); return <line key={a} x1={x0} y1={y0} x2={x1} y2={y1} stroke="currentColor" strokeOpacity=".2" />; })}
      {ticks.map(a => { const [x0, y0] = lab(178, a), [x1, y1] = lab(188, a); return <line key={a} x1={x0} y1={y0} x2={x1} y2={y1} stroke="currentColor" strokeOpacity=".6" />; })}
      {marks.map(([a0, a1, t]) => { const [lx, ly] = lab(122, (a0 + (a1 < a0 ? a1 + 360 : a1)) / 2); return (
        <g key={t}><path d={arc(168, a0, a1 < a0 ? a1 + 360 : a1)} fill="none" stroke="var(--pv-gold)" strokeWidth="7" strokeLinecap="round" />
          <text x={lx} y={ly} textAnchor="middle" dominantBaseline="middle" className="pv-dial-t">{t}</text></g>); })}
      {[[40, 112], [140, 100], [205, 128], [255, 96], [330, 120]].map(([a, r], i) => { const [x, y] = lab(r, a); return <circle key={i} cx={x} cy={y} r="4.5" fill="var(--pv-gold)" />; })}
      <text x="200" y="196" textAnchor="middle" className="pv-dial-c">Your</text>
      <text x="200" y="222" textAnchor="middle" className="pv-dial-c">moment</text>
    </svg>
  );
}

export default function PremiumPage({ market }: { market?: Market }) {
  const [cur, setCur] = useState<PCur>(market ? market.cur : 'AED');
  const [ok, setOk] = useState(false);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (market) return;
    try { const s = localStorage.getItem('naksh_pcur'); setCur(s ? toPCur(s) : toPCur(detectCurrency())); } catch { setCur(toPCur(detectCurrency())); }
    try {
      const lang = localStorage.getItem('naksh_lang');
      const bl = (navigator.language || '').toLowerCase().slice(0, 2);
      if (!lang && ['ar', 'es', 'fr', 'de', 'hi'].includes(bl)) window.location.replace('/' + bl);
    } catch {}
  }, [market]);
  const pick = (c: PCur) => { setCur(c); try { localStorage.setItem('naksh_pcur', c); } catch {} };
  const P = (id: keyof typeof PRICE) => price(id, cur);
  const faq = FAQ(cur);

  function request(e: React.FormEvent) {
    e.preventDefault();
    if (!ok) return;
    const v = (id: string) => ((document.getElementById(id) as HTMLInputElement | null)?.value || '').trim();
    const msg = `*NAKSH369 Private Advisory · Fit call request*\n\n*Name:* ${v('fc_name')}\n*Based in:* ${v('fc_where')}\n*Decision:* ${v('fc_kind')}\n*Interested in:* ${v('fc_offer')}\n*Good times (my time zone):* ${v('fc_times') || '-'}\n\n*Context:*\n${v('fc_ctx') || '-'}\n\n*Consent:* ${consentLine(nowUtc())}\n\n— naksh369.com${market ? '/' + market.slug : ''}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    setSent(true);
  }

  const place = market ? market.place : 'Dubai, Singapore, Australia, London and the US';
  return (
    <div className="pv">
      <a className="pv-skip" href="#main">Skip to content</a>
      <header className="pv-head">
        <div className="pv-wrap pv-head-in">
          <Link href="/" className="pv-logo" aria-label="NAKSH369 home">NAKSH<b>369</b><sup>®</sup><span>Vedic astrology advisory</span></Link>
          <nav className="pv-nav" aria-label="Main">
            <a href="#offers">Advisory</a><a href="#process">How it works</a><a href="#markets">Markets</a><Link href="/readings">Readings</Link><Link href="/ai-automation">AI automation</Link><a href="#faq">FAQ</a>
          </nav>
          <div className="pv-tools">
            <label className="pv-sr" htmlFor="pv_cur">Currency</label>
            <select id="pv_cur" value={cur} onChange={e => pick(e.target.value as PCur)} data-cur-select>
              {PCURS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
            <label className="pv-sr" htmlFor="pv_lang">Language</label>
            <select id="pv_lang" defaultValue="en" onChange={e => { const l = LANGS.find(x => x.code === e.target.value)!; try { localStorage.setItem('naksh_lang', l.code); } catch {} window.location.href = l.href; }}>
              {LANGS.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
            <a className="pv-btn pv-btn-s" href="/apply">Book a fit call</a>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="pv-hero">
          <div className="pv-wrap pv-hero-in">
            <div>
              <p className="pv-kicker">Vedic astrology advisory for leaders in {place}</p>
              <h1>{market ? market.h1 : 'Make your biggest decisions at the right time.'}</h1>
              <p className="pv-lede">{market ? market.intro : 'Himanshou Mehtta is a Life & Growth Strategist and a student of Vedic astrology. He reads your birth chart for the timing of a big career, business or family decision, then talks it through with you in plain business terms. Guidance for reflection, never a prediction.'}</p>
              <div className="pv-ctas">
                <a className="pv-btn" href="/apply">Book a free 20-minute fit call</a>
                <a className="pv-btn pv-btn-o" href="#offers">See the advisory options</a>
              </div>
              <p className="pv-small">Online, in your time zone. The fit call is free. English or Hindi, with translation support for Arabic, Spanish, French and German.</p>
            </div>
            <Dial />
          </div>
        </section>

        <section className="pv-band pv-facts" aria-label="At a glance">
          <div className="pv-wrap pv-grid4">
            <div><strong>5</strong><span>markets served online</span></div>
            <div><strong>6</strong><span>session languages</span></div>
            <div><strong>20 min</strong><span>free fit call before you commit</span></div>
            <div><strong>1 page</strong><span>written decision note after every session</span></div>
          </div>
        </section>

        <section className="pv-sec pv-role" id="role" aria-label="What Himanshou does">
          <div className="pv-wrap pv-grid3">
            <div><h2 className="pv-h3">What he is</h2><p>A Life &amp; Growth Strategist and student of Vedic astrology, using the KP system and numerology, who works one to one.</p></div>
            <div><h2 className="pv-h3">What he brings</h2><p>Years of leading enterprise teams, so every reading ends in options you can act on.</p></div>
            <div><h2 className="pv-h3">What he is not</h2><p>Not a licensed doctor, therapist, healer or financial adviser.</p></div>
          </div>
        </section>

        <section className="pv-sec" id="who">
          <div className="pv-wrap">
            <h2>Who it is for</h2>
            <p className="pv-intro">Four kinds of client come to Private Advisory. Each has a decision that is expensive to get wrong.</p>
            <div className="pv-grid2">
              <article className="pv-card"><h3>Executives at a crossroads</h3><p>VPs, MDs and CXOs weighing a new role, a relocation, a board seat or leaving corporate life.</p><p className="pv-start">Most start with a free fit call, or a Life Map Reading for a personal decision.</p></article>
              <article className="pv-card"><h3>Founders and business owners</h3><p>Launch and signing dates, partner choice, a new venture’s name, and when to expand.</p><p className="pv-start">Most start with a free fit call, then the Growth Blueprint.</p>{(!market || market.slug === 'dubai') && <p><a href="#formula">See the Purpose-Driven Formula for Dubai businesses</a></p>}</article>
              <article className="pv-card"><h3>Small business owners and new founders</h3><p>Professionals leaving a job to start their own business, first-time founders, and owners going through a hard stretch: when to launch, what to call it, whether to expand, hold or change course, and who to partner with.</p><p className="pv-start">Most start with a free fit call, then the Growth Blueprint.</p></article>
              <article className="pv-card"><h3>Couples and families</h3><p>Marriage, compatibility, parenting teenagers and big family moves, for Indian and NRI families abroad.</p><p className="pv-start">Most start with a compatibility reading. <Link href="/readings">See readings</Link></p></article>
            </div>
            {market && (
              <div className="pv-local">
                <h3>What leaders in {market.label === 'USA' ? 'the US' : market.label} bring to us</h3>
                <ul>{market.themes.map(([t, d]) => <li key={t}><strong>{t}.</strong> {d}</li>)}</ul>
                <p>{market.local}</p>
              </div>
            )}
            {market && (
              <div className="pv-local" id="founders">
                <h3>Founder decisions we work on in {market.label === 'USA' ? 'the US' : market.label}</h3>
                <ul>{market.founder.decisions.map(d => <li key={d}>{d}</li>)}</ul>
                <p>{market.founder.hours} The Growth Blueprint is {price('lt', market.cur)} for 90 days and 12 one-to-one sessions, and it starts with a free 20-minute fit call. <Link href="/apply">Book a fit call</Link></p>
                {market.founder.faq.map(([fq, fa]) => <p key={fq}><strong>{fq}</strong> {fa}</p>)}
              </div>
            )}
          </div>
        </section>

        {(!market || market.slug === 'dubai') && (
        <section className="pv-sec pv-formula" id="formula">
          <div className="pv-wrap">
            <h2>The Purpose-Driven Formula for Dubai businesses</h2>
            <p className="pv-intro">For owners and founders in five of Dubai’s busiest trades. Three steps turn a big business move into dates and actions you can plan around.</p>
            <ol className="pv-formula-steps">
              {FORMULA.map(([t, d], i) => <li key={t}><span className="pv-n">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}
            </ol>
            <div className="pv-grid2 pv-segs">
              {SEGMENTS.map(g => (
                <article key={g.name} className="pv-card">
                  <h3>{g.name}</h3>
                  <ul>{g.decisions.map(d => <li key={d}>{d}</li>)}</ul>
                  <p><strong>How he helps:</strong> {g.how}</p>
                  <p className="pv-start">Most start with a {g.start}.</p>
                </article>
              ))}
            </div>
            <p className="pv-small pv-formula-note">These describe the kinds of decisions we help with. They are not client results or predictions. {FORMULA_LIMIT}</p>
            <p><a className="pv-btn pv-btn-d" href="/apply">Book a fit call for your business</a></p>
          </div>
        </section>
        )}

        <section className="pv-sec pv-alt" id="process">
          <div className="pv-wrap">
            <h2>How an engagement works</h2>
            <p className="pv-intro">Four steps, in this order. You decide whether to go ahead only after the fit call.</p>
            <ol className="pv-steps">
              {STEPS.map(([t, d], i) => <li key={t}><span className="pv-n">{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}
            </ol>
          </div>
        </section>

        <section className="pv-sec" id="offers">
          <div className="pv-wrap">
            <div className="pv-row">
              <div><h2>Advisory options</h2><p className="pv-intro">Fixed fees, shown in <span data-cur>{cur}</span>. No discounts and no pressure: the fit call tells you which one, if any, fits.</p></div>
              <div className="pv-curpick" role="group" aria-label="Show prices in">
                {PCURS.map(c => <button key={c} type="button" aria-pressed={cur === c} data-cur-btn={c} onClick={() => pick(c)}>{c}</button>)}
              </div>
            </div>
            <div className="pv-offers">
              {OFFERS.map(o => (
                <article key={o.id} className={'pv-offer' + (o.id === 'lt' ? ' pv-feat' : '')}>
                  <p className="pv-step">{o.step}</p>
                  <h3>{o.name}</h3>
                  <p className="pv-price">{o.id === 'dr' ? <>Free</> : <span data-p={o.id}>{P(o.id)}</span>} <small>{o.unit}</small></p>
                  {o.note && <p className="pv-note">{o.id === 'fa' ? <>or <span data-p="tb">{P('tb')}</span> a month</> : o.note}</p>}
                  <p>{o.who}</p>
                  <ul>{o.gets.map(g => <li key={g}>{g}</li>)}</ul>
                  <a className="pv-link" href="/apply" data-offer={o.name}>{o.id === 'fa' ? 'Ask on your fit call' : 'Start with a fit call'}</a>
                </article>
              ))}
            </div>
            <div className="pv-side">
              <div><h3>{COUPLES.name}</h3><p>{COUPLES.text} <Link href="/readings">See readings</Link>.</p></div>
              <div><h3>Prefer a single reading?</h3><p>NAKSH369 readings in astrology, numerology, tarot and palmistry start at <span data-pr="ask">{(PRICES as any)[cur]?.ask ?? PRICES.USD.ask}</span>. <Link href="/readings">See readings</Link> or <Link href="/free-chart">get your free birth chart</Link>.</p></div>
            </div>
          </div>
        </section>

        <section className="pv-sec pv-dark" id="about">
          <div className="pv-wrap pv-about">
            <div>
              <h2>About Himanshou Mehtta</h2>
              <p className="pv-lede">Himanshou is a Life &amp; Growth Strategist, a student of Vedic astrology, and the Sutradhar of NAKSH369. Before that, he spent his career in enterprise technology, building and leading sales and services teams in London, Singapore, the USA and India. He now works from Dubai.</p>
              <p>He knows the rooms where big decisions are made, and the pressure that comes with them. The chart gives him a structured way to slow a decision down. His business years make sure it ends in something you can act on.</p>
              <p>He also uses AI automation to support your work with him, from chart calculations to written notes and reminders, to help you follow through on your plan. Your sessions and your decisions stay with him and with you.</p>
            </div>
            <ul className="pv-cv">{ABOUT.map(a => <li key={a}>{a}</li>)}</ul>
          </div>
        </section>

        <section className="pv-sec" id="proof">
          <div className="pv-wrap">
            <h2>What clients say</h2>
            <p className="pv-intro">In their own words, from clients whose NAKSH369 readings Himanshou prepared himself. Clients in India, Australia, Singapore and Bahrain rate their readings between 8 and 9.5 out of 10. Names are withheld for privacy, and each quote is shared with the client’s consent.</p>
            <div className="pv-grid2">
              {PROOF.map(p => <figure key={p.who} className="pv-quote"><blockquote>“{p.q}”</blockquote><figcaption>{p.who} · {p.r}</figcaption></figure>)}
            </div>
            <p className="pv-more"><Link href="/readings#readings">Read all client stories</Link></p>
          </div>
        </section>

        <section className="pv-sec pv-alt" id="examples">
          <div className="pv-wrap">
            <h2>{market?.example ? 'A decision we could help you think through' : 'Decisions we help leaders think through'}</h2>
            <p className="pv-intro">Illustrative examples for executives and founders. These are not testimonials or predictions.</p>
            <div className={market?.example ? 'pv-grid1' : 'pv-grid2'}>
              {(market?.example ? [{ ...market.example, where: market.label }] : EXAMPLES).map(e => <article key={e.t} className="pv-card"><h3>{e.where} · {e.t}</h3><p>{e.b}</p></article>)}
            </div>
          </div>
        </section>

        <section className="pv-sec" id="markets">
          <div className="pv-wrap">
            <h2>Where our clients are</h2>
            <p className="pv-intro">Every session is online and scheduled in your local time, with fees in your currency.</p>
            <div className="pv-markets">
              {MARKETS.map(m => (
                <Link key={m.slug} href={'/' + m.slug} className={'pv-mkt' + (market?.slug === m.slug ? ' pv-on' : '')} aria-current={market?.slug === m.slug ? 'page' : undefined}>
                  <strong>{m.label}</strong><span>{m.place}</span><span>Free 20-minute fit call</span>
                </Link>
              ))}
            </div>
            {market && market.q.length > 0 && (
              <div className="pv-qs"><h3>Questions people in {market.label === 'USA' ? 'the US' : market.label} ask</h3>
                <ul>{market.q.map(([s, t]) => <li key={s}><Link href={'/q/' + s}>{t}</Link></li>)}</ul></div>
            )}
          </div>
        </section>

        <section className="pv-sec pv-alt" id="bounds">
          <div className="pv-wrap pv-grid2">
            <div><h2>What this is, and what it is not</h2><p className="pv-intro">Clear limits are part of the service.</p><p><Link href="/disclaimer">Read the Legal Disclaimer</Link></p></div>
            <ul className="pv-checks">{BOUNDS.map(b => <li key={b}>{b}</li>)}</ul>
          </div>
        </section>

        <section className="pv-sec pv-fit" id="fit">
          <div className="pv-wrap pv-grid2">
            <div>
              <h2>Book your free 20-minute fit call</h2>
              <p className="pv-lede">The quickest way is the two-minute application. Himanshou reads every one and replies with a time in your time zone.</p>
              <p><a className="pv-btn" href="/apply">Apply for your free fit call</a></p>
              <p>Prefer WhatsApp? Use the short form here instead.</p>
              <p>No birth details are needed yet. We ask for them only after you decide to go ahead, and we confirm the fee and dates in writing first.</p>
              <p className="pv-small">Prefer to write directly? WhatsApp <a href={`https://wa.me/${WA_NUMBER}`}>+91 83559 04017</a>.</p>
            </div>
            <form className="pv-form" onSubmit={request} noValidate={false}>
              <label htmlFor="fc_name">Your name</label>
              <input id="fc_name" name="name" autoComplete="name" required />
              <label htmlFor="fc_where">Where you are based</label>
              <select id="fc_where" name="where" defaultValue={market ? market.place : ''} required>
                <option value="" disabled>Choose one</option>
                {MARKETS.map(m => <option key={m.slug} value={m.place}>{m.place}</option>)}
                <option value="Elsewhere">Elsewhere</option>
              </select>
              <label htmlFor="fc_kind">The decision</label>
              <select id="fc_kind" name="kind" defaultValue="" required>
                <option value="" disabled>Choose one</option>
                {['A new role or a career move', 'Leaving corporate life or starting a venture', 'Starting a small business', 'A hard stretch in my business', 'Timing a launch, signing or partnership', 'Choosing a business, brand or project name', 'Opening or growing a restaurant', 'A relocation', 'Marriage or a family decision', 'Parenting a teenager', 'Something else'].map(k => <option key={k}>{k}</option>)}
              </select>
              <label htmlFor="fc_offer">Option you are interested in</label>
              <select id="fc_offer" name="offer" defaultValue="Not sure yet">
                <option>Not sure yet</option>
                {OFFERS.map(o => <option key={o.id}>{o.name}</option>)}
              </select>
              <label htmlFor="fc_times">Good times for a call <small>(optional, your time zone)</small></label>
              <input id="fc_times" name="times" placeholder="For example, weekday evenings" />
              <label htmlFor="fc_ctx">A line or two of context <small>(optional)</small></label>
              <textarea id="fc_ctx" name="ctx" rows={3} maxLength={400} />
              <ConsentCheck checked={ok} onChange={setOk} id="fc_consent" />
              <button className="pv-btn" type="submit" disabled={!ok} data-needs="fc_consent">Request my fit call on WhatsApp</button>
              <p className="pv-small" aria-live="polite">{sent ? 'WhatsApp should now be open with your request. Send it there to finish.' : 'Opens WhatsApp with your request filled in. Nothing is sent until you press send there.'}</p>
            </form>
          </div>
        </section>

        <section className="pv-sec" id="faq">
          <div className="pv-wrap pv-narrow">
            <h2>Questions</h2>
            {faq.map(([q, a]) => <details key={q} className="pv-faq"><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>
      </main>

      <footer className="pv-foot">
        <div className="pv-wrap pv-foot-in">
          <div>
            <p className="pv-logo pv-logo-f">NAKSH<b>369</b><sup>®</sup></p>
            <p>Know Your Moment. Grow Your Business. Elevate Your Life.®</p>
            <p className="pv-small">A brand of Mehtta Nova FZCO<br />Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park<br />Dubai Silicon Oasis, Dubai, UAE<br />Trade Licence No. 92937</p>
          </div>
          <div><h3>Advisory</h3><ul><li><a href="#offers">Options and fees</a></li><li><a href="/apply">Book a fit call</a></li>{MARKETS.map(m => <li key={m.slug}><Link href={'/' + m.slug}>{m.label}</Link></li>)}</ul></div>
          <div><h3>NAKSH369</h3><ul><li><Link href="/readings">Readings</Link></li><li><Link href="/free-chart">Free birth chart</Link></li><li><Link href="/readings#readings">Client stories</Link></li><li><Link href="/contact">Contact (UAE)</Link></li></ul></div>
          <div><h3>Follow</h3><ul>
            {[['https://wa.me/918355904017', 'WhatsApp · +91 83559 04017'], ['https://instagram.com/naksh3692026', 'Instagram · @naksh3692026'], ['https://instagram.com/hims_mehta', 'Instagram · @hims_mehta'], ['https://www.facebook.com/share/1GmnRFiq7t/', 'Facebook · NAKSH369'], ['https://www.youtube.com/@HimanshouMehtta-y5r', 'YouTube · @HimanshouMehtta-y5r'], ['https://www.linkedin.com/in/himanshou-m-165b7a5', 'LinkedIn · Himanshou Mehtta'], ['https://x.com/himanshouMehtta', 'X · @himanshouMehtta']].map(([h, t]) => <li key={h}><a href={h}>{t}</a></li>)}
          </ul></div>
        </div>
        <div className="pv-wrap pv-foot-b">
          <p>© 2026 Mehtta Nova FZCO, Dubai, UAE · NAKSH369®. Guidance for personal reflection. Not predictions, and not legal, financial, medical or investment advice.</p>
          <LegalLinks color="rgba(255,255,255,0.75)" size="13px" center={false} />
        </div>
      </footer>
    </div>
  );
}
