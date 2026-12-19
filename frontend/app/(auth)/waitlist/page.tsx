"use client";

import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { TRACE_FORM_PAGE_CSS } from '@/lib/trace-form-page-css';
import Image from 'next/image';

/**
 * Old waitlist confirmation. Trace is open to everyone now, so this page
 * only points people at the feed.
 */
export default function WaitlistPage() {
  const { user, profile, signOut } = useAuth();
  const name = profile?.name || user?.displayName;

  return (
    <main className={`tp ${HOME_FONT_VARS}`}>
      <style>{TRACE_FORM_PAGE_CSS}</style>
      <div className="tp-card">
        <Link href="/" className="tp-logo" aria-label="Trace home">
          <Image src="/trace.webp" alt="" width={26} height={26} priority />
          <span>Trace</span>
        </Link>
        <p className="tp-label">{name ? `Welcome, ${name}` : 'Welcome'}</p>
        <h1 className="tp-title">You&apos;re <em>in</em>. No waiting.</h1>
        <p className="tp-sub">
          The waitlist is closed because Trace is open to everyone. Today&apos;s stories are ready in your feed.
        </p>
        <Link href="/feed" className="tp-primary">Open your feed</Link>
        {user ? (
          <button type="button" className="tp-quiet" onClick={() => void signOut()}>
            Sign out{user.email ? ` of ${user.email}` : ''}
          </button>
        ) : null}
      </div>
    </main>
  );
}
