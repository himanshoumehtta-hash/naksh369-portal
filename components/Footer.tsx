import LegalLinks from './LegalLinks';

export default function Footer() {
  return (
    <footer className="naksh-footer">
      <div className="naksh-footer-brand">
        <span>N</span>AKSH<span>369</span>®
      </div>
      <div className="naksh-footer-tag">Know Your Moment. Grow Your Business. Elevate Your Life.®</div>
      <div className="naksh-footer-legal">
        <div>© {new Date().getFullYear()} NAKSH369. All rights reserved.</div>
        <div style={{marginTop: '4px'}}>
          For spiritual guidance and entertainment purposes only. Not medical, legal or financial advice.
        </div>
        <div style={{marginTop: '8px'}}>
          <LegalLinks color="rgba(253,248,239,0.55)" />
        </div>
        <div style={{marginTop: '4px'}}>A brand of Mehtta Nova FZCO, Premises 92937-001, IFZA Business Park, Building A1, Dubai Digital Park, Dubai Silicon Oasis, Dubai, UAE · Trade Licence No. 92937</div>
      </div>
    </footer>
  );
}
