'use client';

import { useState } from 'react';
import { AUTOMATION_INDUSTRIES, AUTOMATION_CITIES, DEFAULT_TOOL_COST } from '@/lib/automation';

// Illustrative time-value estimate. Runs entirely in the visitor's browser: nothing is sent or stored.
const SIZES: [string, string, number][] = [
  ['small', 'Smaller than this (about half the work)', 0.5],
  ['model', 'About this size', 1],
  ['larger', 'Larger (about one and a half times)', 1.5],
  ['double', 'Much larger (about twice)', 2],
];

function round10(n: number) { return Math.round(n / 10) * 10; }

export default function RoiCalculator({ initialIndustry, initialCity }: { initialIndustry?: string; initialCity?: string } = {}) {
  const startCity = AUTOMATION_CITIES.find(x => x.id === initialCity) || AUTOMATION_CITIES[0];
  const [industry, setIndustry] = useState(AUTOMATION_INDUSTRIES.find(i => i.id === initialIndustry)?.id || AUTOMATION_INDUSTRIES[0].id);
  const [city, setCity] = useState(startCity.id);
  const [size, setSize] = useState('model');
  const [tools, setTools] = useState<string>(String(DEFAULT_TOOL_COST[startCity.currency]));

  const ind = AUTOMATION_INDUSTRIES.find(i => i.id === industry) || AUTOMATION_INDUSTRIES[0];
  const c = AUTOMATION_CITIES.find(x => x.id === city) || AUTOMATION_CITIES[0];
  const scale = (SIZES.find(s => s[0] === size) || SIZES[1])[2];
  const hours = ind.hoursPerMonth * scale;
  const monthly = round10(hours * c.rate);
  const toolCost = Math.max(0, Math.min(1000000, Number(tools) || 0));
  const net = round10(hours * c.rate - toolCost);
  const yearly = round10(net * 12);
  const fmt = (n: number) => `${n < 0 ? '−' : ''}${c.currency} ${Math.abs(n).toLocaleString('en-US')}`;
  const changeCity = (id: string) => {
    const next = AUTOMATION_CITIES.find(x => x.id === id) || AUTOMATION_CITIES[0];
    setCity(next.id);
    setTools(String(DEFAULT_TOOL_COST[next.currency] ?? 0));
  };

  const label: React.CSSProperties = { display: 'block', fontFamily: 'var(--f-caps)', fontSize: '11px', letterSpacing: '1.5px', color: 'var(--gold-deep)', margin: '14px 0 6px' };
  const select: React.CSSProperties = { width: '100%', padding: '10px 12px', border: '1px solid var(--line)', background: 'var(--cream)', color: 'var(--warm-dark)', fontFamily: 'var(--f-sans)', fontSize: '15px' };
  const stat: React.CSSProperties = { flex: '1 1 160px', background: 'var(--cream)', border: '1px solid var(--line)', padding: '14px 16px' };
  const big: React.CSSProperties = { fontFamily: 'var(--f-display)', fontSize: '28px', fontWeight: 500, color: 'var(--teal-deep)', lineHeight: 1.15 };

  return (
    <div style={{ background: 'var(--cream-2)', border: '1px solid var(--line)', padding: '20px 22px' }}>
      <label style={label} htmlFor="roi-industry">Your industry</label>
      <select id="roi-industry" style={select} value={industry} onChange={e => setIndustry(e.target.value)}>
        {AUTOMATION_INDUSTRIES.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
      </select>

      <label style={label} htmlFor="roi-city">Where your team works</label>
      <select id="roi-city" style={select} value={city} onChange={e => changeCity(e.target.value)}>
        {AUTOMATION_CITIES.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}
      </select>

      <label style={label} htmlFor="roi-size">Your workload compared with the example firm ({ind.modelFirm})</label>
      <select id="roi-size" style={select} value={size} onChange={e => setSize(e.target.value)}>
        {SIZES.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
      </select>

      <label style={label} htmlFor="roi-tools">Monthly tools and running costs ({c.currency}, your best guess)</label>
      <input id="roi-tools" type="number" min={0} step={10} inputMode="numeric" style={select} value={tools} onChange={e => setTools(e.target.value)} />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '18px' }} aria-live="polite">
        <div style={stat}><div style={{ fontSize: '13px' }}>Hours back a month</div><div style={big}>about {Math.round(hours)}</div></div>
        <div style={stat}><div style={{ fontSize: '13px' }}>Time value a month</div><div style={big}>{fmt(monthly)}</div></div>
        <div style={stat}><div style={{ fontSize: '13px' }}>Net a month, after tools</div><div style={{ ...big, color: net < 0 ? 'var(--saff-deep)' : 'var(--teal-deep)' }}>{fmt(net)}</div></div>
        <div style={stat}><div style={{ fontSize: '13px' }}>Net a year</div><div style={{ ...big, color: net < 0 ? 'var(--saff-deep)' : 'var(--teal-deep)' }}>{fmt(yearly)}</div></div>
      </div>
      {net < 0 && (
        <p style={{ fontSize: '14px', lineHeight: 1.6, margin: '14px 0 0', color: 'var(--saff-deep)' }}>
          At this size, the tools would cost more than the time they save. That is a useful answer too: it usually means starting with a smaller set-up, or a different task.
        </p>
      )}
      <p style={{ fontSize: '13px', lineHeight: 1.6, margin: '14px 0 0', color: 'var(--warm-mid)' }}>
        Illustrative estimate only, at {c.currency} {c.rate} an hour ({c.rateNote}), with the monthly tool and running costs you entered taken off. One-off set-up costs are not included. Time value becomes a cash saving only when it avoids overtime, a new hire or an outsourced service. Your own numbers are measured on the fit call, and no result is promised. Nothing you choose here is sent or stored.
      </p>
    </div>
  );
}
