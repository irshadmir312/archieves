'use client';

import { useState } from 'react';

const PRESETS = [10, 25, 50, 100];

const FAQS = [
  {
    q: 'Where does my donation go?',
    a: 'Every donation goes directly toward server costs, PDF digitisation, and keeping the archive permanently free.',
  },
  {
    q: 'Are there any processing fees?',
    a: 'Stripe and PayPal each charge a small transaction fee (typically 2.9% + 30¢). The archive receives the remainder. We never charge monthly or platform fees.',
  },
  {
    q: 'Can I cancel a recurring donation?',
    a: 'Yes, at any time. Use the cancellation link in your confirmation email or contact us directly — we will process the cancellation as soon as possible.',
  },
  {
    q: 'Will I receive a receipt?',
    a: 'A confirmation email is sent automatically after each donation. Recurring donors receive a receipt each time a payment is processed.',
  },
];

export default function DonatePage() {
  const [method, setMethod]     = useState<'card' | 'paypal' | 'stripe'>('card');
  const [frequency, setFreq]    = useState<'monthly' | 'yearly' | 'once'>('monthly');
  const [amount, setAmount]     = useState('');
  const [showNote, setShowNote] = useState(false);
  const [note, setNote]         = useState('');
  const [openFaq, setOpenFaq]   = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const addPreset = (n: number) =>
    setAmount((prev) => String((parseFloat(prev) || 0) + n));

  const handleDonate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    setSubmitted(true);
  };

  return (
    <>
      <div className="page-header" style={{ backgroundImage: "url('/page-bg.jpg')" }}>
        <h1>Support the Archive</h1>
      </div>

      <div className="donate-page">
        {/* ── LEFT: info panel ─────────────────────────────── */}
        <aside className="donate-info-panel">
          <div className="dip-eyebrow">The Kashmir Archive</div>
          <h2 className="dip-heading">Your donation keeps history free.</h2>
          <p className="dip-body">
            This archive exists because of people who believe Kashmir&apos;s documented history
            must remain accessible — beyond censorship, beyond erasure, beyond jurisdiction.
          </p>

          <div className="dip-uses">
            <div className="dip-use-item">
              <div className="dip-use-icon">📦</div>
              <div>
                <div className="dip-use-title">Collection</div>
                <div className="dip-use-desc">Sourcing rare books, newspapers, and documents from libraries, personal collections, and out-of-print archives across the region.</div>
              </div>
            </div>
            <div className="dip-use-item">
              <div className="dip-use-icon">🖨️</div>
              <div>
                <div className="dip-use-title">Digitisation</div>
                <div className="dip-use-desc">Scanning and converting physical materials to high-quality PDFs — including fragile documents that exist nowhere else online.</div>
              </div>
            </div>
            <div className="dip-use-item">
              <div className="dip-use-icon">🗄️</div>
              <div>
                <div className="dip-use-title">Preserving Archives</div>
                <div className="dip-use-desc">Maintaining secure, redundant servers outside vulnerable jurisdictions so the collection remains permanently accessible to all.</div>
              </div>
            </div>
          </div>

          <p className="dip-note">
            No administration fees. Stripe and PayPal charge a small transaction fee — everything else goes directly to the archive.
          </p>
        </aside>

        {/* ── CENTER: donation form ─────────────────────────── */}
        <div className="donate-form-panel">
          {/* Payment method sidebar */}
          <div className="donate-method-sidebar">
            <button
              className={'dms-btn' + (method === 'card' ? ' active' : '')}
              onClick={() => setMethod('card')}
            >
              <span className="dms-icon">💳</span>
              <span>Card</span>
            </button>
            <button
              className={'dms-btn' + (method === 'paypal' ? ' active' : '')}
              onClick={() => setMethod('paypal')}
            >
              <span className="dms-icon dms-icon-pp">PP</span>
              <span>PayPal</span>
            </button>
            <button
              className={'dms-btn' + (method === 'stripe' ? ' active' : '')}
              onClick={() => setMethod('stripe')}
            >
              <span className="dms-icon dms-icon-stripe">S</span>
              <span>Stripe</span>
            </button>
          </div>

          {/* Form area */}
          <div className="donate-form-area">
            {submitted ? (
              <div className="donate-success">
                <div className="donate-success-icon">✓</div>
                <h3>Thank you for your support.</h3>
                <p>
                  Payment processing via {method === 'card' ? 'Card' : method === 'paypal' ? 'PayPal' : 'Stripe'} will
                  be activated in the next phase. We will notify you when donations go live.
                </p>
                <button className="donate-cta-btn" onClick={() => { setSubmitted(false); setAmount(''); }}>
                  Make another donation
                </button>
              </div>
            ) : (
              <form onSubmit={handleDonate}>
                {/* Frequency */}
                <div className="dfa-label">Frequency</div>
                <div className="dfa-freq-row">
                  {(['yearly', 'monthly', 'once'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      className={'dfa-freq-btn' + (frequency === f ? ' active' : '')}
                      onClick={() => setFreq(f)}
                    >
                      {f.charAt(0).toUpperCase() + f.slice(1)}
                    </button>
                  ))}
                </div>

                {frequency !== 'once' && (
                  <p className="dfa-freq-note">
                    Recurring donations help sustain the archive long-term. Cancel anytime.
                  </p>
                )}

                {/* Amount */}
                <div className="dfa-label" style={{ marginTop: 24 }}>Donation amount</div>
                <div className="dfa-amount-row">
                  <span className="dfa-currency">$</span>
                  <input
                    className="dfa-amount-input"
                    type="number"
                    min="1"
                    step="any"
                    placeholder="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                  <span className="dfa-currency-code">USD</span>
                </div>

                <div className="dfa-preset-row">
                  {PRESETS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      className="dfa-preset-btn"
                      onClick={() => addPreset(n)}
                    >
                      +{n}
                    </button>
                  ))}
                </div>

                {/* Optional note */}
                <label className="dfa-check-row">
                  <input
                    type="checkbox"
                    checked={showNote}
                    onChange={(e) => setShowNote(e.target.checked)}
                  />
                  <span>Add a note for The Kashmir Archive</span>
                </label>
                {showNote && (
                  <textarea
                    className="dfa-note-input"
                    rows={3}
                    placeholder="Your message (optional)"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                  />
                )}

                <button
                  type="submit"
                  className="donate-cta-btn"
                  disabled={!amount || parseFloat(amount) <= 0}
                >
                  Donate {amount ? `$${parseFloat(amount).toFixed(2)}` : ''} →
                </button>
              </form>
            )}
          </div>
        </div>

        {/* ── RIGHT: FAQ accordion ─────────────────────────── */}
        <aside className="donate-faq-panel">
          <div className="dfp-heading">Frequently asked</div>
          {FAQS.map((faq, i) => (
            <div key={i} className="dfp-item">
              <button
                className={'dfp-q' + (openFaq === i ? ' open' : '')}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{faq.q}</span>
                <span className="dfp-chevron">{openFaq === i ? '−' : '+'}</span>
              </button>
              {openFaq === i && <div className="dfp-a">{faq.a}</div>}
            </div>
          ))}
        </aside>
      </div>
    </>
  );
}
