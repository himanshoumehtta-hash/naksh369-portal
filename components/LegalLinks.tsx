// Site-wide links to the policy pages. Used in every footer.
export const LEGAL_LINKS: [string, string][] = [
  ['/terms', 'Terms and Conditions'],
  ['/privacy', 'Privacy Policy'],
  ['/refund-policy', 'Refund Policy'],
  ['/cancellation-policy', 'Cancellation Policy'],
  ['/disclaimer', 'Legal Disclaimer'],
  ['/contact', 'Contact (UAE)'],
];

export default function LegalLinks({ color = 'var(--teal-deep)', size = '12px', center = true }: { color?: string; size?: string; center?: boolean }) {
  return (
    <nav aria-label="Policies" dir="ltr" style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px', justifyContent: center ? 'center' : 'flex-start', fontFamily: 'var(--f-sans)', fontSize: size }}>
      {LEGAL_LINKS.map(([href, label]) => (
        <a key={href} href={href} style={{ color, textDecoration: 'none' }}>{label}</a>
      ))}
    </nav>
  );
}
