'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { GoogleIcon } from '@/components/NavbarAuth';
import PromoOfferBanner from '@/components/PromoOfferBanner';
import { Check, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import styles from '@/app/page.module.css';

export default function LandingPricingSection() {
  const [statusLoading, setStatusLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [planId, setPlanId] = useState('free');
  const [cycleDates, setCycleDates] = useState({ start: null, end: null });
  const [checkoutLoading, setCheckoutLoading] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const hasRedirectedRef = useRef(false);

  useEffect(() => {
    let isMounted = true;
    async function loadUserPlan() {
      try {
        const res = await fetch('/api/credits/status');
        const data = await res.json();
        if (!isMounted) return;
        if (data?.authenticated) {
          setIsAuthenticated(true);
          setPlanId(data.planId || 'free');
          setCycleDates({
            start: data.cycleStart || null,
            end: data.cycleEnd || null,
          });
        } else {
          setIsAuthenticated(false);
          setPlanId('free');
          setCycleDates({ start: null, end: null });
        }
      } catch {
      } finally {
        if (isMounted) setStatusLoading(false);
      }
    }

    loadUserPlan();

    let subscription = null;
    try {
      const supabase = createClient();
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!isMounted) return;
        if (session?.user) {
          loadUserPlan();
        } else {
          setIsAuthenticated(false);
          setPlanId('free');
        }
      });
      subscription = data?.subscription || null;
    } catch {}

    const resetCheckoutState = (event) => {
      hasRedirectedRef.current = false;
      setCheckoutLoading(null);
      setErrorMsg(null);
      if (event?.persisted) {
        loadUserPlan();
      }
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && hasRedirectedRef.current) {
        hasRedirectedRef.current = false;
        setCheckoutLoading(null);
        setErrorMsg(null);
        loadUserPlan();
      }
    };

    window.addEventListener('pageshow', resetCheckoutState);
    window.addEventListener('pagehide', resetCheckoutState);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      isMounted = false;
      subscription?.unsubscribe();
      window.removeEventListener('pageshow', resetCheckoutState);
      window.removeEventListener('pagehide', resetCheckoutState);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  const handleGoogleSignIn = async (nextPath = '/editor') => {
    try {
      const supabase = createClient();
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(nextPath)}`,
        },
      });
    } catch (err) {
      console.error('Google sign in error:', err);
    }
  };

  const handleUpgradeCheckout = async (targetPlan) => {
    if (!isAuthenticated) {
      await handleGoogleSignIn('/settings');
      return;
    }

    setCheckoutLoading(targetPlan);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/billing/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: targetPlan }),
      });
      const data = await res.json();
      if (!res.ok || !data?.checkoutUrl) {
        throw new Error(data?.error || 'Could not start Dodo checkout.');
      }
      hasRedirectedRef.current = true;
      window.location.href = data.checkoutUrl;
    } catch (err) {
      setErrorMsg(err?.message || 'Unable to start checkout right now.');
      setCheckoutLoading(null);
    }
  };

  return (
    <div className={styles.pricingWrapper}>
      {!(isAuthenticated && planId === 'advanced') && (
        <PromoOfferBanner variant="pricing" currentPlanId={isAuthenticated ? planId : 'free'} />
      )}

      {errorMsg && (
        <div
          style={{
            marginBottom: '16px',
            padding: '10px 14px',
            borderRadius: 'var(--radius-sm)',
            border: '2px solid #DC2626',
            backgroundColor: 'rgba(220, 38, 38, 0.1)',
            color: '#DC2626',
            fontSize: '0.84rem',
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          {errorMsg}
        </div>
      )}

      <div className={styles.pricingGrid}>
        {/* 1. Free Plan */}
        <div className={styles.pricingCard}>
          <div className={styles.compareCardHeader}>
            <span className={styles.pricingPlanTitle}>Free</span>
            {isAuthenticated && planId === 'free' ? (
              <span className="badge-brutal badge-green" style={{ fontSize: '0.68rem' }}>
                CURRENT PLAN
              </span>
            ) : (
              <span className="badge-brutal badge-green" style={{ fontSize: '0.68rem' }}>
                START FREE
              </span>
            )}
          </div>

          <div className={styles.pricingPriceRow}>
            <div className={styles.pricingPrice}>
              $0<span className={styles.pricingPeriod}>/month</span>
            </div>
            <div className={styles.pricingMonthlyPill}>
              5 Edits/day • 1 AI/platform/day
            </div>
            {isAuthenticated && planId === 'free' && cycleDates.end && (
              <div className={styles.pricingCycleNote}>
                Cycle: {cycleDates.start ? `${new Date(cycleDates.start).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} – ` : ''}
                {new Date(cycleDates.end).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })} • Auto-renews monthly
              </div>
            )}
          </div>

          <ul className={styles.privacyList}>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>5 Image Edits / day</strong> (150 edits / month)
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>1 AI Post / platform / day</strong> (X, LinkedIn &amp; Reddit)
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>60 Studio Backgrounds</strong> (10 per category) + 6 Core Tools
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>1 Saved Brand Kit</strong> • Pixelate Blur • 6 Fixed Stickers
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                Default <strong>made with makeapost.site</strong> badge
              </span>
            </li>
          </ul>

          <div className={styles.pricingCtaSlot}>
            {statusLoading || !isAuthenticated ? (
              <button
                type="button"
                onClick={() => handleGoogleSignIn('/editor')}
                className={`btn-brutal ${styles.pricingCtaBtn}`}
              >
                <GoogleIcon size={15} />
                <span>Start Free with Google</span>
                <ArrowRight size={14} />
              </button>
            ) : planId === 'free' ? (
              <Link href="/editor" className={`btn-brutal btn-primary ${styles.pricingCtaBtn}`}>
                <Sparkles size={15} />
                <span>Open Studio</span>
                <ArrowRight size={14} />
              </Link>
            ) : (
              <Link href="/editor" className={`btn-brutal ${styles.pricingCtaBtn}`}>
                <span>Included in Your Plan</span>
                <ArrowRight size={14} />
              </Link>
            )}
          </div>
        </div>

        {/* 2. Pro Plan */}
        <div className={styles.pricingCard}>
          <div className={styles.compareCardHeader}>
            <span className={styles.pricingPlanTitle}>Pro</span>
            {isAuthenticated && planId === 'pro' ? (
              <span className="badge-brutal badge-blue" style={{ fontSize: '0.68rem' }}>
                CURRENT ACTIVE PLAN
              </span>
            ) : (
              <span className="badge-brutal badge-blue" style={{ fontSize: '0.68rem' }}>
                POPULAR
              </span>
            )}
          </div>

          <div className={styles.pricingPriceRow}>
            <div className={styles.pricingPrice}>
              $7<span className={styles.pricingPeriod}>/month</span>
            </div>
            <div className={styles.pricingMonthlyPill}>
              Unlimited Edits • 3 AI/platform/day + BYOK
            </div>
          </div>

          <ul className={styles.privacyList}>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>Unlimited Image Edits</strong> (Zero daily cap)
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>3 AI Posts / platform / day</strong> (or Unlimited with BYOK)
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>150 Backgrounds</strong> (25/category) + All 10 Annotation Tools
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>Custom Stickers</strong> + Frosted &amp; Pixelate Blur + <strong>3 Brand Kits</strong>
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>Hide Watermark</strong> + Custom Gemini API Key (BYOK)
              </span>
            </li>
          </ul>

          <div className={styles.pricingCtaSlot}>
            {isAuthenticated && planId === 'pro' ? (
              <Link href="/editor" className={`btn-brutal btn-secondary ${styles.pricingCtaBtn}`}>
                <Sparkles size={15} />
                <span>Open Studio (Active)</span>
                <ArrowRight size={14} />
              </Link>
            ) : isAuthenticated && planId === 'advanced' ? (
              <Link href="/editor" className={`btn-brutal ${styles.pricingCtaBtn}`}>
                <span>Included in Advanced</span>
                <ArrowRight size={14} />
              </Link>
            ) : (
              <button
                type="button"
                disabled={checkoutLoading !== null}
                onClick={() => handleUpgradeCheckout('pro')}
                className={`btn-brutal btn-secondary ${styles.pricingCtaBtn}`}
              >
                {checkoutLoading === 'pro' ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Opening Checkout...</span>
                  </>
                ) : (
                  <>
                    <span>Upgrade for Powerful Experience — $7/mo</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* 3. Advanced Plan */}
        <div className={styles.pricingCardFeatured}>
          <div className={styles.compareCardHeader}>
            <span className={styles.pricingPlanTitle}>Advanced</span>
            {isAuthenticated && planId === 'advanced' ? (
              <span className="badge-brutal badge-yellow" style={{ fontSize: '0.68rem' }}>
                CURRENT ACTIVE PLAN
              </span>
            ) : (
              <span className="badge-brutal badge-yellow" style={{ fontSize: '0.68rem' }}>
                CREATOR BRAND
              </span>
            )}
          </div>

          <div className={styles.pricingPriceRow}>
            <div className={styles.pricingPrice}>
              $15<span className={styles.pricingPeriod}>/month</span>
            </div>
            <div className={styles.pricingMonthlyPill}>
              Unlimited Edits • 5 AI/platform/day + BYOK
            </div>
          </div>

          <ul className={styles.privacyList}>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>Unlimited Image Edits</strong> + <strong>5 AI Posts / platform / day</strong>
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>All 180+ Backgrounds</strong> (Full 30/category unlocked)
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>All 10 Tools</strong> + Custom Stickers + Frosted &amp; Pixelate Blur
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>5 Saved Brand Kits + Auto-Apply</strong> on new screenshots
              </span>
            </li>
            <li>
              <Check size={16} className={styles.privacyIconYes} />
              <span>
                <strong>Custom Brand Handle</strong> (@you / domain) + <strong>BYOK Unlimited AI</strong>
              </span>
            </li>
          </ul>

          <div className={styles.pricingCtaSlot}>
            {isAuthenticated && planId === 'advanced' ? (
              <Link href="/editor" className={`btn-brutal btn-primary ${styles.pricingCtaBtn}`}>
                <Sparkles size={15} />
                <span>Open Studio (Active)</span>
                <ArrowRight size={14} />
              </Link>
            ) : (
              <button
                type="button"
                disabled={checkoutLoading !== null}
                onClick={() => handleUpgradeCheckout('advanced')}
                className={`btn-brutal btn-primary ${styles.pricingCtaBtn}`}
              >
                {checkoutLoading === 'advanced' ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    <span>Opening Checkout...</span>
                  </>
                ) : (
                  <>
                    <span>Upgrade for Powerful Experience — $15/mo</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Full 3-Plan Feature Comparison Table */}
      <div
        className="card-brutal"
        style={{
          marginTop: '28px',
          backgroundColor: 'var(--surface)',
          overflow: 'hidden',
          padding: 0,
        }}
      >
        <div
          style={{
            padding: '16px 20px',
            borderBottom: 'var(--border)',
            backgroundColor: 'var(--card-bg-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <div>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-heading)', fontSize: '1.08rem', fontWeight: 800 }}>
              Complete Plan Comparison
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '0.8rem', color: 'var(--muted)' }}>
              Transparent limits built for speed, reliability, and zero hidden charges.
            </p>
          </div>
          <span className="badge-brutal badge-yellow" style={{ fontSize: '0.68rem' }}>
            NO AUTO-SURPRISES
          </span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              minWidth: '640px',
              borderCollapse: 'collapse',
              fontSize: '0.84rem',
              textAlign: 'left',
            }}
          >
            <thead>
              <tr style={{ borderBottom: 'var(--border)', backgroundColor: 'var(--bg-secondary)' }}>
                <th style={{ padding: '12px 16px', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Feature</th>
                <th style={{ padding: '12px 16px', fontWeight: 800, fontFamily: 'var(--font-heading)' }}>Free ($0/mo)</th>
                <th style={{ padding: '12px 16px', fontWeight: 800, fontFamily: 'var(--font-heading)', backgroundColor: 'rgba(56, 189, 248, 0.14)' }}>
                  Pro ($7/mo)
                </th>
                <th style={{ padding: '12px 16px', fontWeight: 800, fontFamily: 'var(--font-heading)', backgroundColor: 'rgba(255, 217, 61, 0.22)' }}>
                  Advanced ($15/mo)
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Daily Image Edits', '5 / day', 'Unlimited', 'Unlimited'],
                ['AI Posts (Platform Key)', '1 / platform / day', '3 / platform / day', '5 / platform / day'],
                ['Custom Gemini API Key (BYOK)', 'Not included', 'Included (Unlimited AI)', 'Included (Unlimited AI)'],
                ['Studio Backgrounds (180+)', '10 / category (60 total)', '25 / category (150 total)', 'All 30 / category (180+ total)'],
                ['Annotation Tools', '6 Core Tools', 'All 10 Tools', 'All 10 Tools'],
                ['Blur Redaction Style', 'Pixelate Only', 'Pixelate + Frosted', 'Pixelate + Frosted'],
                ['Launch Stickers', '6 Fixed Examples', 'Fixed + Custom Builder', 'Fixed + Custom Builder'],
                ['Saved Brand Kits', '1 Kit', '3 Kits', '5 Kits + Auto-Apply'],
                ['Export Watermark', 'Default makeapost.site', 'Hide Watermark', 'Custom Brand Handle (@you)'],
              ].map(([label, freeVal, proVal, advVal], idx) => (
                <tr
                  key={label}
                  style={{
                    borderBottom: idx < 8 ? '1px solid var(--border-color)' : 'none',
                  }}
                >
                  <td style={{ padding: '11px 16px', fontWeight: 700, color: 'var(--ink)' }}>{label}</td>
                  <td style={{ padding: '11px 16px', color: 'var(--muted)' }}>{freeVal}</td>
                  <td style={{ padding: '11px 16px', fontWeight: 700, backgroundColor: 'rgba(56, 189, 248, 0.06)' }}>
                    {proVal}
                  </td>
                  <td style={{ padding: '11px 16px', fontWeight: 800, backgroundColor: 'rgba(255, 217, 61, 0.10)' }}>
                    {advVal}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
