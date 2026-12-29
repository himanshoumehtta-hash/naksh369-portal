'use client';
import { useEffect, useState } from 'react';

// Private owner view on /admin: MOMENT Discovery leads with focus area, source and a suggested next action,
// plus anonymous step counts (visits, starts, finished) so drop-offs are visible.
type Lead = {
  id: string; created_at: string; is_test: boolean; name: string; country: string | null; email: string | null; whatsapp: string | null;
  preferred_channel: string; goal_area: string; decision_style?: string | null; outcome: string | null; recommended_path: string; source: string; next_action: string;
  optin_email_insights: boolean; optin_whatsapp_insights: boolean; optin_app_launch: boolean; optin_fit_contact: boolean;
  report_email_status: string; report_whatsapp_status: string;
};
const STYLE_NAMES: Record<string, string> = { strategist: 'Strategist', pioneer: 'Pioneer', connector: 'Connector', builder: 'Steady Builder' };
type ChartLead = { id: string; created_at: string; is_test: boolean; name: string; email: string; whatsapp: string; country: string | null; source: string };
type ToolLead = { id: string; created_at: string; is_test: boolean; tool: string; name: string; email: string; whatsapp: string; country: string | null; focus_area: string | null; optin_fit_contact: boolean; source: string };
const TOOL_NAMES: Record<string, string> = { business_growth: 'Business Growth Diagnostic', career_scorecard: 'Career Growth Scorecard', ai_sales_readiness: 'AI Sales Readiness Test', planner_2027: '2027 Growth Planner' };
type Data = { leads: Lead[]; steps: Record<string, number>; sources: Record<string, number>; chart_leads?: ChartLead[]; tool_leads?: ToolLead[] };

const cell: React.CSSProperties = { padding: '8px 10px', borderBottom: '1px solid var(--line)', verticalAlign: 'top', fontSize: '13px' };
const head: React.CSSProperties = { ...cell, fontFamily: 'var(--f-caps)', fontSize: '8px', letterSpacing: '1.5px', color: 'var(--gold-deep)', textAlign: 'left' };

export default function DiscoveryLeads({ token }: { token: string | null }) {
  const [days, setDays] = useState(30);
  const [test, setTest] = useState(false);
  const [data, setData] = useState<Data | null>(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (!token) return;
    setErr('');
    fetch(`/api/admin/discovery?days=${days}${test ? '&test=1' : ''}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => (d.success ? setData(d.data) : setErr(d.message || 'Could not load Discovery leads')))
      .catch(() => setErr('Could not load Discovery leads'));
  }, [token, days, test]);

  const s = data?.steps || {};
  const funnel = [
    { label: 'Visits', v: s.view || 0 }, { label: 'Started', v: s.start || 0 }, { label: 'Goal answered', v: s.goals || 0 },
    { label: 'Ratings done', v: s.ratings || 0 }, { label: 'Finished (lead)', v: s.completed || 0 },
  ];
  const optins = (l: Lead) => [l.optin_fit_contact && 'fit call', l.optin_email_insights && 'email insights', l.optin_whatsapp_insights && 'WhatsApp insights', l.optin_app_launch && 'app launch'].filter(Boolean).join(', ') || 'none';

  return (
    <section style={{ background: 'var(--cream)', border: '1px solid var(--line)', padding: '20px', marginBottom: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '10px' }}>
        <h2 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: '24px', color: 'var(--teal-deep)', margin: 0 }}>MOMENT Discovery and free Life Map leads</h2>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', fontSize: '13px' }}>
          <select value={days} onChange={e => setDays(Number(e.target.value))}>
            {[7, 30, 90, 365].map(d => <option key={d} value={d}>Last {d} days</option>)}
          </select>
          <label><input type="checkbox" checked={test} onChange={e => setTest(e.target.checked)} /> Show test entries</label>
        </div>
      </div>
      {err && <p style={{ color: 'var(--saff-deep)', fontSize: '13px' }}>{err}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '8px', margin: '16px 0' }}>
        {funnel.map(f => (
          <div key={f.label} style={{ border: '1px solid var(--line)', padding: '10px', textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: '26px', color: 'var(--teal-deep)' }}>{f.v}</div>
            <div style={{ fontFamily: 'var(--f-caps)', fontSize: '8px', letterSpacing: '1.5px', color: 'var(--gold-deep)' }}>{f.label}</div>
          </div>
        ))}
      </div>
      {data && Object.keys(data.sources).length > 0 && (
        <p style={{ fontSize: '12px', margin: '0 0 12px' }}>Where visits came from: {Object.entries(data.sources).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${v}`).join(' · ')}</p>
      )}
      {data && data.leads.length === 0 ? (
        <p style={{ fontStyle: 'italic', fontSize: '14px' }}>No Discovery leads in this period yet.</p>
      ) : data && (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', width: '100%' }}>
            <thead><tr>
              {['When', 'Name', 'Email', 'WhatsApp', 'Focus area', 'Decision style', 'Source', 'Asked for', 'Next action'].map(h => <th key={h} style={head}>{h}</th>)}
            </tr></thead>
            <tbody>
              {data.leads.map(l => (
                <tr key={l.id}>
                  <td style={cell}>{new Date(l.created_at).toLocaleString()}{l.is_test ? ' (test)' : ''}</td>
                  <td style={cell}>{l.name}{l.country ? <div style={{ fontSize: '11px', opacity: 0.7 }}>{l.country}</div> : null}</td>
                  <td style={cell}>{l.email ? <a href={`mailto:${l.email}`}>{l.email}</a> : '-'}</td>
                  <td style={cell}>{l.whatsapp ? <a href={`https://wa.me/${l.whatsapp.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer">{l.whatsapp}</a> : '-'}{l.preferred_channel === 'whatsapp' ? ' ★' : ''}</td>
                  <td style={cell}>{l.goal_area}{l.outcome ? <div style={{ fontSize: '11px', opacity: 0.7 }}>{l.outcome}</div> : null}</td>
                  <td style={cell}>{l.decision_style ? (STYLE_NAMES[l.decision_style] || l.decision_style) : '-'}</td>
                  <td style={cell}>{l.source}</td>
                  <td style={cell}>{optins(l)}</td>
                  <td style={cell}>{l.next_action}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ fontSize: '11px', opacity: 0.7, marginTop: '8px' }}>★ marks the channel the visitor prefers. Contact people only for what they asked for.</p>
        </div>
      )}
      {data && (
        <>
          <h3 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: '20px', color: 'var(--teal-deep)', margin: '24px 0 8px' }}>Free tool leads</h3>
          {(data.tool_leads || []).length === 0 ? (
            <p style={{ fontStyle: 'italic', fontSize: '14px' }}>No free tool leads in this period yet.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ borderCollapse: 'collapse', width: '100%' }}>
                <thead><tr>{['When', 'Tool', 'Name', 'Email', 'WhatsApp', 'Work on first', 'Fit call?', 'Source'].map(h => <th key={h} style={head}>{h}</th>)}</tr></thead>
                <tbody>
                  {(data.tool_leads || []).map(l => (
                    <tr key={l.id}>
                      <td style={cell}>{new Date(l.created_at).toLocaleString()}{l.is_test ? ' (test)' : ''}</td>
                      <td style={cell}>{TOOL_NAMES[l.tool] || l.tool}</td>
                      <td style={cell}>{l.name}{l.country ? <div style={{ fontSize: '11px', opacity: 0.7 }}>{l.country}</div> : null}</td>
                      <td style={cell}><a href={`mailto:${l.email}`}>{l.email}</a></td>
                      <td style={cell}><a href={`https://wa.me/${l.whatsapp.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer">{l.whatsapp}</a></td>
                      <td style={cell}>{l.focus_area || '-'}</td>
                      <td style={cell}>{l.optin_fit_contact ? 'Yes' : '-'}</td>
                      <td style={cell}>{l.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <h3 style={{ fontFamily: 'var(--f-display)', fontWeight: 300, fontSize: '20px', color: 'var(--teal-deep)', margin: '24px 0 8px' }}>Free Life Map leads</h3>
          {(data.chart_leads || []).length === 0 ? (
            <p style={{ fontStyle: 'italic', fontSize: '14px' }}>No free Life Map leads in this period yet.</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ borderCollapse: 'collapse', width: '100%' }}>
                <thead><tr>{['When', 'Name', 'Email', 'WhatsApp', 'Country', 'Source'].map(h => <th key={h} style={head}>{h}</th>)}</tr></thead>
                <tbody>
                  {(data.chart_leads || []).map(l => (
                    <tr key={l.id}>
                      <td style={cell}>{new Date(l.created_at).toLocaleString()}{l.is_test ? ' (test)' : ''}</td>
                      <td style={cell}>{l.name}</td>
                      <td style={cell}><a href={`mailto:${l.email}`}>{l.email}</a></td>
                      <td style={cell}><a href={`https://wa.me/${l.whatsapp.replace(/[^\d]/g, '')}`} target="_blank" rel="noopener noreferrer">{l.whatsapp}</a></td>
                      <td style={cell}>{l.country || '-'}</td>
                      <td style={cell}>{l.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}
