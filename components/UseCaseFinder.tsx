'use client';

import { useState } from 'react';
import { AUTOMATION_CITIES } from '@/lib/automation';
import { FIT_CALL_BOOKING_URL } from '@/lib/booking';
import {
  ADMIN_HOURS_SAVED_PER_PERSON, DRAINS, ENQUIRY_LEVELS, FINDER_INDUSTRIES, MINUTES_SAVED_PER_ENQUIRY, SYSTEMS, TEAM_SIZES, type Drain,
} from '@/lib/useCaseFinder';

// Runs entirely in the visitor's browser: nothing entered here is sent or stored.
const round10 = (n: number) => Math.round(n / 10) * 10;

export default function UseCaseFinder() {
  const [industry, setIndustry] = useState('');
  const [team, setTeam] = useState('s');
  const [enquiries, setEnquiries] = useState('b');
  const [drain, setDrain] = useState<Drain>('enquiries');
  const [city, setCity] = useState(AUTOMATION_CITIES[0].id);
  const [systems, setSystems] = useState<string[]>(['WhatsApp', 'Email']);
  const [done, setDone] = useState(false);

  const ind = FINDER_INDUSTRIES.find((i) => i.id === industry);
  const c = AUTOMATION_CITIES.find((x) => x.id === city) || AUTOMATION_CITIES[0];
  const people = (TEAM_SIZES.find((t) => t[0] === team) || TEAM_SIZES[1])[2];
  const volume = (ENQUIRY_LEVELS.find((e) => e[0] === enquiries) || ENQUIRY_LEVELS[1])[2];
  const hours = Math.round((volume * MINUTES_SAVED_PER_ENQUIRY) / 60 + people * ADMIN_HOURS_SAVED_PER_PERSON);
  const value = round10(hours * c.rate);
  const cases = ind ? [...ind.cases].sort((a, b) => Number(b[0] === drain) - Number(a[0] === drain)).slice(0, 3) : [];
  const toggle = (s: string) => setSystems((cur) => (cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]));

  const label: React.CSSProperties = { display: 'block', fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '1.5px', color: 'var(--gold-deep)', margin: '14px 0 6px' };
  const select: React.CSSProperties = { width: '100%', padding: '10px 12px', border: '1px solid var(--line)', background: 'var(--cream)', color: 'var(--warm-dark)', fontSize: '15px' };
  const btn: React.CSSProperties = { display: 'inline-block', marginTop: '16px', background: 'var(--teal-deep)', color: 'var(--cream)', padding: '12px 22px', border: 'none', textDecoration: 'none', fontFamily: 'var(--f-caps)', fontSize: '12px', letterSpacing: '2px', cursor: 'pointer' };

  return (
    <div style={{ background: 'var(--cream-2)', border: '1px solid var(--line)', padding: '20px 22px' }}>
      <label style={{ ...label, marginTop: 0 }} htmlFor="ucf-industry">1. Your industry</label>
      <select id="ucf-industry" style={select} value={industry} onChange={(e) => { setIndustry(e.target.value); setDone(false); }}>
        <option value="">Choose your industry</option>
        {FINDER_INDUSTRIES.map((i) => <option key={i.id} value={i.id}>{i.name}</option>)}
      </select>

      {ind && (
        <>
          <p style={{ fontSize: '14px', margin: '14px 0 0' }}>2. A few quick details, so the use cases fit your business.</p>
          <label style={label} htmlFor="ucf-team">Team size</label>
          <select id="ucf-team" style={select} value={team} onChange={(e) => setTeam(e.target.value)}>
            {TEAM_SIZES.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
          <label style={label} htmlFor="ucf-enq">New enquiries, tickets or applications</label>
          <select id="ucf-enq" style={select} value={enquiries} onChange={(e) => setEnquiries(e.target.value)}>
            {ENQUIRY_LEVELS.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
          <label style={label} htmlFor="ucf-drain">Where your team loses the most time</label>
          <select id="ucf-drain" style={select} value={drain} onChange={(e) => setDrain(e.target.value as Drain)}>
            {DRAINS.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
          <label style={label} htmlFor="ucf-city">Where your team works</label>
          <select id="ucf-city" style={select} value={city} onChange={(e) => setCity(e.target.value)}>
            {AUTOMATION_CITIES.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}
          </select>
          <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
            <legend style={label}>Tools you use today</legend>
            {SYSTEMS.map((s) => (
              <label key={s} style={{ display: 'inline-block', marginRight: '16px', fontSize: '14px' }}>
                <input type="checkbox" checked={systems.includes(s)} onChange={() => toggle(s)} /> {s}
              </label>
            ))}
          </fieldset>
          <button type="button" style={btn} onClick={() => setDone(true)}>Show my use cases</button>
        </>
      )}

      {ind && done && (
        <div aria-live="polite" style={{ marginTop: '22px', borderTop: '1px solid var(--line)', paddingTop: '16px' }}>
          <p style={{ fontFamily: 'var(--f-display)', fontSize: '22px', color: 'var(--teal-deep)', margin: '0 0 8px' }}>Where to start for your {ind.name.toLowerCase()} business</p>
          <ol style={{ paddingLeft: '20px', margin: '0 0 10px' }}>
            {cases.map(([, text]) => <li key={text} style={{ fontSize: '15px', lineHeight: 1.6, marginBottom: '6px' }}>{text}</li>)}
          </ol>
          {systems.length > 0 && <p style={{ fontSize: '14px', margin: '0 0 8px' }}>Built into the tools you already use: {systems.join(', ')}.</p>}
          <p style={{ fontSize: '14px', margin: '0 0 8px' }}><strong>Safeguard:</strong> {ind.guardrail}</p>
          <p style={{ fontSize: '16px', margin: '12px 0 4px' }}><strong>Illustrative time back:</strong> about {hours} hours a month, worth about {c.currency} {value.toLocaleString('en-US')} before tools.</p>
          <p style={{ fontSize: '12px', lineHeight: 1.6, color: 'var(--warm-muted)', margin: 0 }}>Worked out as {volume} enquiries × {MINUTES_SAVED_PER_ENQUIRY} minutes saved each, plus {people} people × {ADMIN_HOURS_SAVED_PER_PERSON} hours of admin saved a month, at {c.currency} {c.rate} an hour ({c.rateNote}). An illustrative estimate, not a result for any client, and nothing is guaranteed. Your real numbers are measured on the fit call. Nothing you enter here is sent or stored.</p>
          <a href={FIT_CALL_BOOKING_URL} style={btn}>Book a free 20-minute fit call</a>
        </div>
      )}
    </div>
  );
}
