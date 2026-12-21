// NAKSH369 AI marketplace: low-priced readings written by the NAKSH369 AI system, ordered and delivered on WhatsApp.
// Goes live together with the reading service (services/reading). Until then it stays on the preview branch.
const ITEMS: [string, string, string][] = [
  ['Astrology', 'Your birth chart read for one question or a full Blueprint.', 'Birth date, time and place'],
  ['Numerology', 'Your birth and destiny numbers, and a name check.', 'Full name and birth date'],
  ['Tarot', 'Cards drawn at random for your question, each one explained.', 'Your question'],
  ['Palmistry hand scan', 'The main lines and shape of both hands.', 'Clear photos of both palms'],
  ['Face reading', 'Traditional face reading of your features, for reflection.', 'One clear front-facing photo'],
  ['Vastu floor plan', 'A Vastu look at your home or office layout, room by room.', 'A floor plan, with north marked'],
  ['Car numerology', 'Your numbers, the plate numbers you are choosing between, colours and the best days to take delivery.', 'Birth date, plates, delivery dates'],
  ['Property registration muhurat', 'The best windows to register or buy property, during office hours, in your date range.', 'Birth details, dates, city'],
  ['Marriage muhurat', 'Wedding windows checked for both partners, to take to your family priest.', 'Both birth details, dates, city'],
  ['Interview muhurat', 'The best hours on your interview day, or the best day in a range.', 'Birth details, dates, city'],
];

export default function AiMarketplace({ price }: { price: string }) {
  return (
    <section id="ai-marketplace" style={{ padding: 'clamp(56px,8vw,108px) var(--pad)', background: 'var(--cream)' }}>
      <div style={{ maxWidth: 'var(--max)', margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: 'clamp(30px,4vw,52px)', lineHeight: 1.1, color: 'var(--teal-deep)', marginBottom: '12px' }}>The NAKSH369 AI marketplace</h2>
        <p style={{ fontFamily: 'var(--f-sans)', fontSize: '16px', lineHeight: 1.65, color: 'var(--warm-mid)', maxWidth: '680px', marginBottom: '28px' }}>
          Ten kinds of reading and timing report, written by the NAKSH369 AI system. Start with your free birth chart, pick the reading, and finish on WhatsApp: send what it asks for, pay by the link it sends, and your reading arrives there. No person reviews it and there is no call. From {price}.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: '16px' }}>
          {ITEMS.map(([t, d, need]) => (
            <div key={t} style={{ background: 'var(--cream-2)', border: '1px solid var(--line-soft)', padding: '22px' }}>
              <h3 style={{ fontFamily: 'var(--f-display)', fontSize: '22px', fontWeight: 500, color: 'var(--teal-deep)', marginBottom: '6px' }}>{t}</h3>
              <p style={{ fontFamily: 'var(--f-sans)', fontSize: '14px', lineHeight: 1.6, color: 'var(--warm-mid)', marginBottom: '10px' }}>{d}</p>
              <p style={{ fontFamily: 'var(--f-sans)', fontSize: '13px', color: 'var(--teal-deep)', fontWeight: 600 }}>You send: {need}</p>
            </div>
          ))}
        </div>
        <p style={{ fontFamily: 'var(--f-sans)', fontSize: '13px', lineHeight: 1.6, color: 'var(--warm-muted)', marginTop: '20px', maxWidth: '760px' }}>
          Photos and floor plans are used only to write your reading and are deleted 30 days after delivery, or sooner if you reply DELETE MY DATA. Face and palm readings are for reflection: they never comment on health, age, ethnicity or religion. Vastu suggestions are about layout and use of space, not building safety or structural advice.
        </p>
        <p style={{ marginTop: '18px' }}><a href="/free-chart" style={{ fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '2px', color: 'var(--cream)', background: 'var(--teal-deep)', padding: '14px 26px', textDecoration: 'none', display: 'inline-block' }}>START WITH YOUR FREE CHART →</a></p>
      </div>
    </section>
  );
}
