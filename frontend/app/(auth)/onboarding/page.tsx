'use client';

import LandingDeliveryTime from '@/components/feed-v2/LandingDeliveryTime';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { ALL_INTERESTS } from '@/components/feed-v2/FeedApp';
import { trackDailyBriefPreferenceChanged, trackOnboardingCompleted } from '@/lib/posthog';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { TRACE_FORM_PAGE_CSS } from '@/lib/trace-form-page-css';
import Image from 'next/image';

const CAT_LABELS: Record<string, string> = {
  ai: 'AI',
  markets: 'Markets',
  'ux-design': 'Design',
  robotics: 'Robotics',
  tech: 'Tech',
  startups: 'Startups',
  security: 'Security',
  'open-source': 'Open source',
  policy: 'Policy',
};

export default function OnboardingPage() {
  const { user, profile, profileResolved, refreshProfile } = useAuth();
  const router = useRouter();
  const [interests, setInterests] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [dailyBrief, setDailyBrief] = useState(true);

  useEffect(() => {
    if (hydrated || !profileResolved) return;
    if (profile) {
      setInterests(Array.isArray(profile.interests) ? (profile.interests as string[]).filter((i) => ALL_INTERESTS.includes(i)) : []);
    }
    setHydrated(true);
  }, [profile, profileResolved, hydrated]);

  function toggle(t: string) {
    setInterests((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  }

  async function save() {
    if (busy || !user) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({
          interests,
          onboarded: true,
          onboardedAt: new Date().toISOString(),
          newsletterOptIn: dailyBrief,
          dailyNewsletterEnabled: dailyBrief,
        }),
      });
      if (!res.ok) throw new Error(`save failed (${res.status})`);
      trackOnboardingCompleted({
        interests_count: interests.length,
        hobbies_count: 0,
        daily_brief_enabled: dailyBrief,
      });
      if (dailyBrief) trackDailyBriefPreferenceChanged(true, 'onboarding');
      await refreshProfile().catch(() => null);
      router.replace('/feed');
    } catch {
      setError("Your topics didn't save. Check your connection and try again.");
      setBusy(false);
    }
  }

  return (
    <main className={`tp ${HOME_FONT_VARS}`}>
      <style>{TRACE_FORM_PAGE_CSS}</style>
      <div className="tp-card">
        <p className="tp-logo">
          <Image src="/trace.webp" alt="" width={26} height={26} priority />
          <span>Trace</span>
        </p>
        <p className="tp-label">Welcome to Trace</p>
        <h1 className="tp-title">Pick a few topics and the feed is <em>yours</em>.</h1>
        <p className="tp-sub">Topics only change the order of Popular on Home. They never hide stories, and you can change them any time in Profile.</p>

        <section className="tp-section" aria-labelledby="ob-topics">
          <h2 className="tp-heading" id="ob-topics">Topics <span>pick any</span></h2>
          <div className="tp-chips">
            {ALL_INTERESTS.map((t) => (
              <button key={t} type="button" className="tp-chip" onClick={() => toggle(t)} aria-pressed={interests.includes(t)}>
                {CAT_LABELS[t] || t}
              </button>
            ))}
          </div>
        </section>

        <section className="tp-section">
          <label className="tp-check">
            <input type="checkbox" checked={dailyBrief} onChange={(event) => setDailyBrief(event.target.checked)} disabled={busy} />
            <span>
              <strong>Send me the morning email</strong>
              Your top 10 stories every day around <LandingDeliveryTime />. One tap to turn it off.
            </span>
          </label>
        </section>

        {error ? <p className="tp-error" role="alert">{error}</p> : null}
        <button type="button" className="tp-primary" onClick={save} disabled={busy || !user}>
          {busy ? 'Saving…' : 'Build my feed'}
        </button>
        <button
          type="button"
          className="tp-quiet"
          onClick={() => {
            try { sessionStorage.setItem('trace_onboarding_skipped', '1'); } catch {}
            router.replace('/feed');
          }}
          disabled={busy}
        >
          Skip for now
        </button>
      </div>
    </main>
  );
}
