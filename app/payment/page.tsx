'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import PaymentDisclaimer, { CONSENT_VERSION } from '@/components/PaymentDisclaimer';
import LegalLinks from '@/components/LegalLinks';
import { PRICES } from '@/lib/currency';

function PaymentContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const readingId = searchParams.get('readingId');
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [token, setToken] = useState('');
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem('naksh_token');
    const user = JSON.parse(localStorage.getItem('naksh_user') || '{}');
    if (!t) { router.push('/auth/login'); return; }
    setToken(t);
    if (user.first_name) setName(user.first_name);
  }, [router]);

  const handlePaymentDone = async () => {
    setLoading(true);
    try {
      await fetch('/api/payment/notify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ readingId, name, consent: accepted, consentVersion: CONSENT_VERSION }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="text-6xl mb-6">🙏</div>
          <h1 className="text-3xl font-serif text-white mb-4">Payment Received!</h1>
          <div className="card-cosmic mb-6">
            <p className="text-gray-300 text-sm leading-relaxed">
              Thank you, <span className="text-gold-400">{name}</span>. Your payment has been notified to NAKSH369.
            </p>
            <p className="text-gray-400 text-sm mt-3">
              Your Life Map Reading, a 9-page personal report, will reach you on WhatsApp within <span className="text-gold-400">24 hours</span>.
            </p>
          </div>
          <Link href="/dashboard" className="btn-gold inline-block">View Dashboard →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-10 px-6">
      <div className="max-w-lg mx-auto">
        <div className="text-center mb-8">
          <Link href="/" className="text-gold-400 tracking-[0.3em] font-bold text-lg">NAKSH369</Link>
          <h1 className="text-2xl font-serif text-white mt-4 mb-2">Complete Your Payment</h1>
          <p className="text-gray-500 text-sm">Read the notice, then scan the QR code with your UAE bank app</p>
        </div>

        {/* Amount */}
        <div className="card-cosmic text-center mb-6">
          <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">Amount to Pay</p>
          <p className="text-gold-400 text-5xl font-serif font-light">{PRICES.AED.bp}</p>
          <p className="text-gray-500 text-sm mt-2">Life Map Reading — Full Reading</p>
        </div>

        <PaymentDisclaimer checked={accepted} onChange={setAccepted} />
        {accepted && (<>
        {/* UAE QR */}
        <div className="card-cosmic mb-6">
          <p className="text-center text-gray-400 text-xs uppercase tracking-widest mb-4">Scan with your UAE bank app</p>
          <div className="bg-white rounded-lg p-4 mb-4 text-center">
            <img src="/mashreq-qr.jpg" alt="UAE payment QR code for MEHTTA NOVA FZCO" className="w-64 mx-auto object-contain" />
          </div>
          <p className="text-gray-300 text-sm text-center">Pay {PRICES.AED.bp} to MEHTTA NOVA FZCO (merchant tag SB613HI). This works with UAE bank accounts only.</p>
          <p className="text-gray-500 text-xs text-center mt-3">Paying from outside the UAE? Message us on WhatsApp at +91 83559 04017 and we will tell you how to pay.</p>
        </div>

        <button
          onClick={handlePaymentDone}
          disabled={loading}
          className="btn-gold w-full py-4 text-base"
        >
          {loading ? 'Notifying NAKSH369...' : `✅ I Have Paid ${PRICES.AED.bp}`}
        </button>
        </>)}

        <p className="text-center text-gray-600 text-xs mt-4">
          Life Map Reading delivered on WhatsApp within 24 hours of your payment being confirmed
        </p>

        <div className="section-divider" />

        <p className="text-center text-gray-600 text-xs">
          Questions? WhatsApp: <span className="text-gold-500">+91 83559 04017</span>
        </p>
        <div className="mt-4 text-xs"><LegalLinks color="#9ca3af" /></div>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-400">Loading payment...</p>
      </div>
    }>
      <PaymentContent />
    </Suspense>
  );
}
