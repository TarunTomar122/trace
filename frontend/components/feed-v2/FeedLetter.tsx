'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Check, Mail } from 'lucide-react';
import LandingDeliveryTime from '@/components/feed-v2/LandingDeliveryTime';
import { SignupTrap, trapValue } from '@/components/SignupTrap';
import { firstTouch } from '@/lib/first-touch';
import { isNewsletterSubscribed, markNewsletterSubscribed, onNewsletterSubscribed } from '@/lib/newsletter-local';
import { trackNewsletterPrompt, trackNewsletterSignup } from '@/lib/posthog';

const FALLBACK_ERROR = "Couldn't subscribe right now. Try again in a moment.";

/** This device already signed up. False on the server and the first paint, so the cached page hydrates cleanly. */
function useLocallySubscribed(): boolean {
  return useSyncExternalStore(onNewsletterSubscribed, isNewsletterSubscribed, () => false);
}

/**
 * The Trace Daily signup on /feed: in the right rail on wide screens, and under the story of the
 * day on phones and tablets (`placement`). Guests only: the email form uses the same endpoint,
 * source, trap field and tracking as the other site forms. FeedApp doesn't render this for
 * signed-in readers; they manage Trace Daily from their profile.
 */
export default function FeedLetter({ placement }: { placement: 'feed_rail' | 'feed_inline' }) {
  const subscribedHere = useLocallySubscribed();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const titleId = `feed-letter-${placement}`;

  const showForm = !subscribedHere && status !== 'done';
  useEffect(() => {
    const input = inputRef.current;
    if (!showForm || !input || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || isNewsletterSubscribed()) return;
      trackNewsletterPrompt(placement);
      observer.disconnect();
    });
    observer.observe(input);
    return () => observer.disconnect();
  }, [placement, showForm]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trap = trapValue(event.currentTarget);
    if (status === 'loading') return;
    setStatus('loading');
    setMessage('');
    try {
      const res = await fetch('/api/newsletter-subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source: 'feed_prompt', ...firstTouch(), ...trap }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(typeof data.error === 'string' && data.error ? data.error : FALLBACK_ERROR);
      if (data.status !== 'already') trackNewsletterSignup('feed_prompt', { placement });
      setMessage(data.message || "You're in! Check your inbox.");
      setStatus('done');
      // Last: this also flips the other copy of the form (rail or inline) to its done state.
      markNewsletterSubscribed();
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error && err.message && !/fetch|JSON|token/i.test(err.message) ? err.message : FALLBACK_ERROR);
      window.setTimeout(() => inputRef.current?.focus(), 0);
    }
  }

  // Phones: a device that already subscribed doesn't need a card under the lead story.
  // (A signup that just happened keeps its "You're in" message.)
  if (placement === 'feed_inline' && subscribedHere && status !== 'done') return null;

  let body: React.ReactNode;
  if (status === 'done' || subscribedHere) {
    body = (
      <p className="letter-done" role="status">
        <Check size={16} aria-hidden="true" /> {status === 'done' ? message : 'You’re subscribed on this device.'}
      </p>
    );
  } else {
    body = (
      <>
        <form className="letter-form" onSubmit={submit} aria-labelledby={titleId}>
          <SignupTrap />
          <input
            ref={inputRef}
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            aria-label="Email address"
            autoComplete="email"
            inputMode="email"
            aria-invalid={status === 'error' || undefined}
          />
          <button type="submit" className="letter-btn" disabled={status === 'loading'}>
            {status === 'loading' ? 'Subscribing…' : 'Subscribe free'}
          </button>
        </form>
        {status === 'error' ? <p className="letter-error" role="alert">{message}</p> : null}
      </>
    );
  }

  return (
    <section className={`letter ${placement === 'feed_inline' ? 'in-list' : 'in-rail'}`} aria-labelledby={titleId}>
      <div className="mail-heading"><Mail size={17} strokeWidth={1.8} aria-hidden="true" />Trace Daily</div>
      <h2 id={titleId}>{!showForm ? 'Your daily brief' : 'Get the morning brief'}</h2>
      <p>
        {!showForm ? 'Scheduled daily at ' : 'Ten tech stories, free in your inbox every day at '}
        <span className="letter-time"><LandingDeliveryTime /></span>.
      </p>
      {body}
    </section>
  );
}
