'use client';
import type { LifeMap, AreaCard } from '@/lib/freeReport';

// The free NAKSH369 Golden Life Map, in the layout of Himanshou's sample (24 Dec 2026).
// Nine pages on screen; each prints on its own A4 page via "Download PDF".

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');
#glm{--navy:#132A30;--gold:#A97E2F;--goldl:#D9B46A;--cream:#FAF6EE;--sand:#F2E8D6;--line:#E8DCC3;--ink:#1C2B30;--mute:#5D6A6E;font-family:Inter,system-ui,sans-serif;color:var(--ink);margin:0 0 20px}
#glm *{box-sizing:border-box}
#glm .pg{background:var(--cream);border:1px solid var(--line);margin:0 0 18px;position:relative;overflow:hidden}
#glm .pg.in{border-top:8px solid var(--gold);padding:clamp(22px,5vw,56px) clamp(18px,5vw,56px) 64px}
#glm .top{display:flex;justify-content:space-between;font-weight:700;font-size:13px;color:var(--ink);border-bottom:1px solid var(--line);padding-bottom:12px;margin-bottom:28px}
#glm .top span:last-child{color:var(--gold);font-size:11px;letter-spacing:.06em}
#glm .k{font-size:11px;font-weight:700;letter-spacing:.06em;color:#7A5A1E;text-transform:uppercase;margin:0 0 6px}
#glm h2,#glm h3,#glm h4{font-family:'Playfair Display',Georgia,serif;margin:0;color:var(--ink)}
#glm h2{font-weight:400;font-size:clamp(30px,5vw,44px);line-height:1.1}
#glm h3{font-weight:700;font-size:clamp(21px,3vw,26px);line-height:1.2;margin:2px 0 10px}
#glm h4{font-weight:700;font-size:19px;margin:2px 0 8px}
#glm .sub{color:var(--mute);font-size:15px;margin:6px 0 24px}
#glm p{font-size:15.5px;line-height:1.6;margin:0 0 10px}
#glm .card{background:#fff;border:1px solid var(--line);border-radius:12px;padding:22px 24px;margin:0 0 16px}
#glm .box{background:var(--sand);border-radius:12px;padding:20px 24px;margin:0 0 16px}
#glm .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px;margin:0 0 16px}
#glm .grid .card{margin:0}
#glm .opp{color:var(--mute);border-bottom:1px solid var(--line);padding-bottom:12px;margin-bottom:12px}
#glm .foot{position:absolute;left:clamp(18px,5vw,56px);right:clamp(18px,5vw,56px);bottom:18px;display:flex;justify-content:space-between;gap:10px;border-top:1px solid var(--line);padding-top:10px;font-size:11px;font-weight:700;color:var(--mute);letter-spacing:.03em}
#glm .foot b{color:var(--gold)}
#glm .cover{background:var(--navy);color:#fff;padding:clamp(28px,6vw,64px) clamp(18px,5vw,56px) 40px;position:relative}
#glm .cover .k{color:var(--goldl)}
#glm .cover h1{font-family:'Playfair Display',Georgia,serif;font-weight:400;font-size:clamp(44px,9vw,72px);line-height:1.05;margin:18px 0 20px;color:#fff;position:relative}
#glm .cover .tag{font-family:'Playfair Display',Georgia,serif;color:var(--goldl);font-size:22px;margin:14px 0 0}
#glm .cover .lede{color:#E9D9B8;font-size:17px;line-height:1.55;max-width:470px;margin:0 0 28px;position:relative}
#glm .cover hr{border:0;border-top:3px solid var(--gold);margin:0}
#glm .wheel{position:absolute;right:-90px;top:-40px;width:340px;opacity:.9}
#glm .who{padding:clamp(24px,5vw,48px) clamp(18px,5vw,56px) 70px}
#glm .who h2{margin:6px 0 10px}
#glm .facts{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;border-top:1px solid var(--line);padding-top:18px;margin:20px 0 24px}
#glm .facts b{display:block;font-size:16px;margin-top:4px}
#glm .msg{background:#fff;border:1px solid var(--line);border-radius:12px;padding:22px 26px}
#glm .msg p{font-size:18px;line-height:1.55}
#glm .note{color:var(--mute);font-size:13px;margin:18px 0 0}
#glm .gold{background:var(--navy);color:#fff;border-radius:12px;padding:22px 26px;margin:0 0 16px}
#glm .gold .k{color:var(--goldl)}
#glm .gold p{color:#F4EBDD;font-size:17px}
#glm .badge{display:inline-block;background:var(--gold);color:#fff;font-size:10px;font-weight:700;letter-spacing:.06em;border-radius:20px;padding:3px 10px;margin-left:8px;vertical-align:middle}
#glm .quote{background:var(--navy);border-radius:12px;padding:30px;text-align:center;margin:0 0 16px}
#glm .quote p{font-family:'Playfair Display',Georgia,serif;color:#fff;font-size:clamp(22px,3.4vw,30px);line-height:1.3;margin:0 0 12px}
#glm .quote span{color:var(--goldl);font-size:11px;font-weight:700;letter-spacing:.06em}
#glm .tools{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:0 0 16px}
#glm .tools button,#glm .tools a,#glm .btn{background:var(--navy);color:#fff;border:0;border-radius:8px;padding:12px 20px;font:600 13px Inter,sans-serif;cursor:pointer;text-decoration:none;display:inline-block}
#glm .tools a{background:var(--gold)}
#glm .warn{background:#fff;border-left:3px solid var(--gold);padding:10px 14px;margin:0 0 16px;font-size:13px;color:var(--mute)}
@media print{
  @page{size:A4;margin:0}
  body *{visibility:hidden!important}
  #glm,#glm *{visibility:visible!important}
  #glm{position:absolute;left:0;top:0;width:210mm;margin:0}
  #glm .tools,#glm .np{display:none!important}
  #glm .pg{width:210mm;min-height:297mm;border:0;margin:0;break-after:page}
  #glm .pg:last-child{break-after:auto}
  #glm *{-webkit-print-color-adjust:exact;print-color-adjust:exact}
}`;

function Wheel() {
  const spokes = Array.from({ length: 48 }, (_, i) => i * 7.5);
  return (
    <svg className="wheel" viewBox="0 0 340 340" aria-hidden="true">
      <g fill="none" stroke="#5E7378" strokeWidth="0.8">
        <circle cx="170" cy="170" r="165" /><circle cx="170" cy="170" r="128" /><circle cx="170" cy="170" r="82" />
        {spokes.map(a => { const r = (a * Math.PI) / 180; return <line key={a} x1={170 + 82 * Math.cos(r)} y1={170 + 82 * Math.sin(r)} x2={170 + 165 * Math.cos(r)} y2={170 + 165 * Math.sin(r)} />; })}
      </g>
      <circle cx="170" cy="170" r="104" fill="none" stroke="#D9B46A" strokeWidth="2" />
    </svg>
  );
}

const Top = () => <div className="top"><span>NAKSH369®</span><span>KNOW YOUR MOMENT®</span></div>;
const Foot = ({ n, who }: { n: number; who: string }) => <div className="foot"><span>NAKSH369® / PREPARED FOR {who.toUpperCase()}</span><b>{String(n).padStart(2, '0')} / 09</b></div>;

function Area({ n, a }: { n: number; a: AreaCard }) {
  return (
    <div className="card">
      <div className="k">{String(n).padStart(2, '0')} / {a.label}</div>
      <h3>{a.headline}</h3>
      <p>{a.text}</p>
      <div className="k">Your opportunity</div>
      <p className="opp">{a.opportunity}</p>
      <div className="k">One positive step</div>
      <p style={{ margin: 0 }}>{a.step}</p>
    </div>
  );
}

export function printReport() {
  window.print();
}

export default function MomentReport({ report: r, priceLifeMap, bookHref = '#book' }: { report: LifeMap; priceLifeMap: string; bookHref?: string }) {
  const who = r.name || 'you';
  const P = r.pages;
  const Head = ({ n, p }: { n: number; p: { kicker: string; title: string; sub: string } }) => (
    <><Top /><div className="k">{String(n).padStart(2, '0')} / {p.kicker}</div><h2>{p.title}</h2><p className="sub">{p.sub}</p></>
  );
  return (
    <div id="glm">
      <style>{CSS}</style>
      <div className="tools">
        <button type="button" onClick={printReport}>Download PDF</button>
        <a href={bookHref}>Book the full Life Map Reading</a>
      </div>
      {r.cautions.map(c => <div key={c} className="warn np">{c}</div>)}

      <section className="pg">
        <div className="cover">
          <Wheel />
          <div className="k">JAI GANESH / NAKSH369®</div>
          <div className="tag">Know Your Moment®</div>
          <h1>Your Golden<br />Life Map</h1>
          <p className="lede">A personal guide to your strengths, opportunities and the beautiful chapters you can build next.</p>
          <hr />
        </div>
        <div className="who">
          <div className="k">Prepared especially for</div>
          <h2>{r.name || 'You'}</h2>
          <p style={{ color: 'var(--mute)' }}>Your outlook for the years ahead</p>
          <div className="facts">
            <div><div className="k">Birth date</div><b>{r.birth.date}</b></div>
            <div><div className="k">Local time</div><b>{r.birth.time}</b></div>
            <div><div className="k">Birthplace</div><b>{r.birth.place}</b></div>
          </div>
          <div className="msg"><div className="k">A message for you</div><p style={{ margin: 0 }}>{r.message}</p></div>
          <p className="note">Positive Vedic reflections and practical suggestions. A personal guide, not a promise of future events.</p>
        </div>
        <Foot n={1} who={who} />
      </section>

      <section className="pg in">
        <Head n={1} p={P.personal} />
        <div className="box"><div className="k">Your central theme</div><h3>{r.theme.headline}</h3><p style={{ margin: 0 }}>{r.theme.text}</p></div>
        <div className="grid">
          {r.cards.map((c, i) => <div key={c.label} className="card"><div className="k">{String(i + 1).padStart(2, '0')} / {c.label}</div><h4>{c.headline}</h4><p style={{ margin: 0, fontSize: '14.5px' }}>{c.text}</p></div>)}
        </div>
        <div className="box"><div className="k">Your intention for the year ahead</div><p style={{ margin: 0 }}>{r.intention}</p></div>
        <Foot n={2} who={who} />
      </section>

      <section className="pg in"><Head n={2} p={P.work} /><Area n={1} a={r.areas.career} /><Area n={2} a={r.areas.professional} /><Foot n={3} who={who} /></section>
      <section className="pg in"><Head n={3} p={P.money} /><Area n={3} a={r.areas.business} /><Area n={4} a={r.areas.wealth} /><Foot n={4} who={who} /></section>
      <section className="pg in"><Head n={4} p={P.love} /><Area n={5} a={r.areas.marriage} /><Area n={6} a={r.areas.family} /><Foot n={5} who={who} /></section>
      <section className="pg in"><Head n={5} p={P.joy} /><Area n={7} a={r.areas.happiness} /><Area n={8} a={r.areas.health} /><Foot n={6} who={who} /></section>
      <section className="pg in">
        <Head n={6} p={P.learn} />
        <Area n={9} a={r.areas.education} />
        <div className="box"><div className="k">{r.learning.kicker}</div><h3>{r.learning.title}</h3>{r.learning.steps.map(s => <p key={s} style={{ margin: '0 0 4px' }}>{s}</p>)}</div>
        <Foot n={7} who={who} />
      </section>

      <section className="pg in">
        <Head n={7} p={P.golden} />
        <div className="gold"><div className="k">★ Your golden period</div><p style={{ margin: 0 }}>{r.goldenLine}</p></div>
        {r.chapters.map(c => (
          <div key={c.dates} className="card" style={c.golden ? { borderColor: 'var(--gold)', borderWidth: '2px' } : undefined}>
            <div className="k">{c.dates}{c.golden && <span className="badge">GOLDEN PERIOD</span>}</div>
            <h4>{c.headline}</h4>
            <p style={{ margin: 0, fontSize: '14.5px' }}>{c.text}</p>
          </div>
        ))}
        <div className="box"><div className="k">{r.goldenNote.title}</div><p style={{ margin: 0 }}>{r.goldenNote.text}</p></div>
        <Foot n={8} who={who} />
      </section>

      <section className="pg in">
        <Head n={8} p={P.next} />
        {r.next.map(x => <div key={x.when} className="card"><div className="k">{x.when}</div><h4>{x.title}</h4><p style={{ margin: 0, fontSize: '14.5px' }}>{x.text}</p></div>)}
        <div className="quote"><p>{r.quote}</p><span>NAKSH369® / KNOW YOUR MOMENT®</span></div>
        <div className="grid">
          <div className="card"><div className="k">{r.cta.lifeMapTitle} · {priceLifeMap}</div><p style={{ fontSize: '14.5px' }}>{r.cta.lifeMap}</p><a className="btn np" href={bookHref}>Book my reading</a></div>
          <div className="card"><div className="k">{r.cta.growthTitle}</div><p style={{ fontSize: '14.5px' }}>{r.cta.growth}</p><a className="btn np" href="/apply">Apply for the free fit call</a></div>
        </div>
        <p className="note" style={{ marginTop: 0 }}>{r.about} Prepared privately for {who} by the {r.engine} | naksh369.com</p>
        <p className="note" style={{ marginTop: '4px' }}>{r.disclaimer.slice(2).join(' ')}</p>
        <p style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: '20px', margin: '14px 0 0' }}>Himanshou Mehtta</p>
        <p className="note" style={{ marginTop: 0 }}>Life &amp; Growth Strategist · Student of Vedic Astrology</p>
        <Foot n={9} who={who} />
      </section>
    </div>
  );
}
