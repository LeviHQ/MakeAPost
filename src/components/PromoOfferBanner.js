'use client';

import { useState, useEffect } from 'react';
import { Tag, Copy, Check, ArrowRight, Sparkles } from 'lucide-react';

const PROMO_CODE = 'GET50';

export default function PromoOfferBanner({ variant = 'pricing', currentPlanId = null }) {
  const [copied, setCopied] = useState(false);
  const [detectedPlanId, setDetectedPlanId] = useState(currentPlanId);

  useEffect(() => {
    if (currentPlanId !== null) {
      setDetectedPlanId(currentPlanId);
      return;
    }
    let isMounted = true;
    fetch('/api/credits/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!isMounted || !data) return;
        setDetectedPlanId(data.authenticated ? data.planId || 'free' : 'free');
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, [currentPlanId]);

  if (detectedPlanId === 'advanced') {
    return null;
  }

  const isProUser = detectedPlanId === 'pro';

  const handleCopyCode = () => {
    try {
      navigator.clipboard?.writeText(PROMO_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  if (variant === 'hero') {
    return (
      <div
        style={{
          width: '100%',
          backgroundColor: 'var(--accent-yellow)',
          color: '#09090B',
          borderBottom: 'var(--border)',
          padding: '8px 16px',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '8px 12px',
            fontSize: '0.82rem',
            fontWeight: 800,
            textAlign: 'center',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              backgroundColor: '#09090B',
              color: '#FFD93D',
              padding: '2px 8px',
              borderRadius: '999px',
              fontSize: '0.7rem',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '0.04em',
            }}
          >
            <Sparkles size={11} />
            <span>LAUNCH &amp; NEW YEAR OFFER</span>
          </span>

          <span>
            {isProUser
              ? '50% OFF Advanced Plan — Use Code:'
              : '50% OFF Pro & Advanced Plans — Use Code:'}
          </span>

          <button
            type="button"
            onClick={handleCopyCode}
            title="Click to copy GET50 promo code"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '3px 10px',
              backgroundColor: '#FFFFFF',
              color: '#09090B',
              border: '2px solid #09090B',
              borderRadius: '6px',
              fontFamily: 'var(--font-mono)',
              fontWeight: 900,
              fontSize: '0.78rem',
              boxShadow: '2px 2px 0 #09090B',
              cursor: 'pointer',
            }}
          >
            <span>{copied ? 'COPIED!' : PROMO_CODE}</span>
            {copied ? <Check size={12} style={{ color: '#16A34A' }} /> : <Copy size={12} />}
          </button>

          <a
            href="#pricing"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              color: '#09090B',
              fontWeight: 900,
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
            }}
          >
            <span>Claim 50% Off</span>
            <ArrowRight size={13} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div
      className="card-brutal"
      style={{
        marginBottom: variant === 'modal' ? '4px' : '22px',
        padding: variant === 'modal' ? '12px 14px' : '16px 20px',
        backgroundColor: 'var(--surface)',
        border: '2.5px solid var(--border-color)',
        boxShadow: '4px 4px 0 var(--accent-yellow)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', flex: '1 1 260px' }}>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <span className="badge-brutal badge-yellow" style={{ fontSize: '0.7rem', padding: '2px 9px' }}>
            <Tag size={11} />
            <span>LAUNCH &amp; NEW YEAR SPECIAL • 50% OFF</span>
          </span>
        </div>
        <div style={{ fontSize: variant === 'modal' ? '0.84rem' : '0.94rem', fontWeight: 800, color: 'var(--ink)', lineHeight: 1.4 }}>
          {isProUser ? (
            <>
              Get 50% OFF Advanced ($7.50/mo) — apply code{' '}
              <span style={{ fontFamily: 'var(--font-mono)', textDecoration: 'underline' }}>{PROMO_CODE}</span> at Dodo checkout.
            </>
          ) : (
            <>
              Get 50% OFF Pro ($3.50/mo) or Advanced ($7.50/mo) — apply code{' '}
              <span style={{ fontFamily: 'var(--font-mono)', textDecoration: 'underline' }}>{PROMO_CODE}</span> at Dodo checkout.
            </>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={handleCopyCode}
        className="btn-brutal btn-primary"
        style={{
          padding: variant === 'modal' ? '7px 12px' : '9px 16px',
          fontSize: '0.82rem',
          fontFamily: 'var(--font-mono)',
          fontWeight: 900,
          gap: '6px',
          flexShrink: 0,
        }}
      >
        {copied ? <Check size={14} style={{ color: '#16A34A' }} /> : <Copy size={14} />}
        <span>{copied ? 'COPIED GET50!' : `COPY CODE: ${PROMO_CODE}`}</span>
      </button>
    </div>
  );
}
