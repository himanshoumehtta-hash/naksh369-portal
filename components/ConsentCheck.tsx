'use client';
import { PolicyLinks } from './PaymentDisclaimer';

/** Required tick box before a visitor sends birth or contact details. Starts unticked. */
export default function ConsentCheck({ checked, onChange, id = 'consent_box' }: { checked: boolean; onChange: (v: boolean) => void; id?: string }) {
  return (
    <div style={{ border: '1px solid var(--line-soft)', background: 'var(--cream)', padding: '12px 14px', margin: '0 0 14px' }}>
      <label htmlFor={id} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontFamily: 'var(--f-sans)', fontSize: '13px', lineHeight: 1.55, color: 'var(--warm-dark)', cursor: 'pointer' }}>
        <input id={id} type="checkbox" required checked={checked} onChange={e => onChange(e.target.checked)} style={{ marginTop: '3px', width: '18px', height: '18px', flexShrink: 0 }} />
        <span>I have read, agree to and accept the Terms and Conditions, the Legal Disclaimer and the Privacy Policy, and I agree that NAKSH369, a brand of Mehtta Nova FZCO, may use my birth details and contact details to prepare my reading and to contact me about it.</span>
      </label>
      <PolicyLinks />
    </div>
  );
}
