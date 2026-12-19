"use client";

import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import type { AuthorizationRequest, ConsentClient, NewsletterState } from '@/lib/oauth-authorize';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { TRACE_MCP_URL } from '@/lib/oauth-config';
import { TRACE_FORM_PAGE_CSS } from '@/lib/trace-form-page-css';

type ConsentInfo = { email: string | null; newsletter: NewsletterState; profileReady: boolean };

const NEWSLETTER_COPY: Record<Exclude<NewsletterState, 'will_subscribe'>, string> = {
  subscribed: "You already get Trace Daily by email. Unsubscribe any time; your agent keeps access.",
  unsubscribed: "Your Trace daily email is off, so connecting won't turn it on. Your agent gets access either way.",
};

function requestBody(request: AuthorizationRequest, decision: 'allow' | 'deny', newsletter: boolean) {
  return JSON.stringify({
    decision,
    newsletter,
    client_id: request.clientId,
    redirect_uri: request.redirectUri,
    response_type: 'code',
    code_challenge: request.codeChallenge,
    code_challenge_method: 'S256',
    state: request.state ?? undefined,
    scope: request.scope,
    resource: request.resource,
  });
}

export function OAuthShell({ children }: { children: ReactNode }) {
  return (
    <main className={`tp oa ${HOME_FONT_VARS}`}>
      <style>{TRACE_FORM_PAGE_CSS + css}</style>
      <div className="tp-card">
        <Link href="/" aria-label="Trace home" className="tp-logo">
          <Image src="/trace.webp" width={26} height={26} alt="" priority />
          <span>Trace</span>
        </Link>
        {children}
      </div>
    </main>
  );
}

export function OAuthProblem({ message, returnTo }: { message: string; returnTo?: { href: string; destination: string } }) {
  return (
    <OAuthShell>
      <p className="tp-label">Connect an agent</p>
      <h1 className="tp-title">This sign-in link doesn&apos;t work.</h1>
      <p className="tp-sub" role="alert">{message}</p>
      {returnTo ? <a className="tp-secondary oa-return" href={returnTo.href}>Return to {returnTo.destination}</a> : null}
      <p className="tp-fine">Remove Trace from your app and add <code>{TRACE_MCP_URL}</code> again. Setup steps for each app are on <Link href="/agents">yourtrace.online/agents</Link>.</p>
    </OAuthShell>
  );
}

export default function OAuthConsent({ request, client }: { request: AuthorizationRequest; client: ConsentClient }) {
  const { user, loading, profileResolved, profileRefreshFailed, signInWithGoogle, signOut } = useAuth();
  const [info, setInfo] = useState<ConsentInfo | null>(null);
  const [busy, setBusy] = useState<'allow' | 'deny' | 'signin' | null>(null);
  const [error, setError] = useState('');
  const [done, setDone] = useState<'allowed' | 'denied' | null>(null);
  const [wantsEmail, setWantsEmail] = useState(true);

  useEffect(() => {
    if (!user) {
      setInfo(null);
      return;
    }
    let cancelled = false;
    void user.getIdToken()
      .then((idToken) => fetch('/api/oauth/consent', {
        headers: { Authorization: `Bearer ${idToken}` },
        credentials: 'same-origin',
        cache: 'no-store',
      }))
      .then(async (response) => {
        if (!response.ok) throw new Error(`consent info ${response.status}`);
        const next = await response.json() as ConsentInfo;
        if (!cancelled) setInfo(next);
      })
      .catch(() => {
        // The default copy is still right; Allow re-checks on the server.
        if (!cancelled) setInfo({ email: user.email, newsletter: 'will_subscribe', profileReady: true });
      });
    return () => { cancelled = true; };
  }, [user, profileResolved]);

  const signIn = async () => {
    setBusy('signin');
    setError('');
    const result = await signInWithGoogle('read', { rememberIntent: false });
    if (result.status === 'error') setError("Google sign-in didn't finish. Try again.");
    setBusy(null);
  };

  const switchAccount = async () => {
    setError('');
    await signOut().catch(() => undefined);
    await signIn();
  };

  const decide = async (decision: 'allow' | 'deny') => {
    setBusy(decision);
    setError('');
    try {
      const idToken = user ? await user.getIdToken() : null;
      const response = await fetch('/api/oauth/consent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
        },
        credentials: 'same-origin',
        body: requestBody(request, decision, wantsEmail),
      });
      const body = await response.json().catch(() => ({})) as { redirect?: string; error?: string };
      if (!response.ok || !body.redirect) throw new Error(body.error || 'Could not finish connecting. Try again.');
      setDone(decision === 'allow' ? 'allowed' : 'denied');
      window.location.assign(body.redirect);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not finish connecting. Try again.');
      setBusy(null);
    }
  };

  if (done) {
    return (
      <OAuthShell>
        <p className="tp-label">{done === 'allowed' ? 'Connected' : 'Cancelled'}</p>
        <h1 className="tp-title">{done === 'allowed' ? `Sending you back to ${client.destination}…` : 'Nothing was shared.'}</h1>
        <p className="tp-sub">
          {done === 'allowed'
            ? `${client.name} can now read your Trace brief. Close this tab once your app says it's connected.`
            : `You told ${client.name} no. You can close this tab.`}
        </p>
      </OAuthShell>
    );
  }

  const ready = Boolean(user) && !loading && (profileResolved || profileRefreshFailed) && info !== null;
  const newsletter = info?.newsletter ?? 'will_subscribe';

  return (
    <OAuthShell>
      <p className="tp-label">Connect an agent</p>
      <h1 className="tp-title">{client.name} wants to read your Trace brief.</h1>
      <p className="tp-sub">
        {client.verifiedHost
          ? <>Verified app from <strong>{client.verifiedHost}</strong>. </>
          : <>The app chose the name &ldquo;{client.name}&rdquo;; Trace can&apos;t verify it. </>}
        After you choose, you go back to <strong>{client.destination}</strong>.
      </p>
      {client.local ? (
        <p className="oa-warn">Only allow this if you just asked an app on this computer to connect to Trace. Any program running here could open this page.</p>
      ) : null}

      <ul className="oa-perms">
        <li><span className="oa-yes" aria-hidden="true">✓</span>Read today&apos;s top tech stories, builds and conversations, with sources</li>
        <li><span className="oa-no" aria-hidden="true">✕</span>Can&apos;t change your account, post, or buy anything</li>
      </ul>

      {newsletter === 'will_subscribe' ? (
        <label className="tp-check oa-email">
          <input type="checkbox" checked={wantsEmail} onChange={(event) => setWantsEmail(event.target.checked)} disabled={busy !== null} />
          <span>Also send me Trace Daily by email. Unsubscribe any time; your agent keeps access either way.</span>
        </label>
      ) : (
        <p className={`tp-panel oa-email${newsletter === 'unsubscribed' ? ' muted' : ''}`}>{NEWSLETTER_COPY[newsletter]}</p>
      )}

      {error ? <p className="tp-error" role="alert">{error}</p> : null}

      {loading ? (
        <p className="tp-fine">Checking your sign-in…</p>
      ) : !user ? (
        <>
          <button type="button" className="tp-primary" onClick={() => void signIn()} disabled={busy !== null}>
            {busy === 'signin' ? 'Opening Google…' : 'Sign in with Google to continue'}
          </button>
          <button type="button" className="tp-secondary" onClick={() => void decide('deny')} disabled={busy !== null}>Cancel</button>
          <p className="tp-fine">New to Trace? Signing in creates your free account.</p>
        </>
      ) : (
        <>
          <p className="oa-account">
            Signed in as <strong>{info?.email || user.email || 'your Google account'}</strong>
            <button type="button" className="tp-link" onClick={() => void switchAccount()} disabled={busy !== null}>Use another account</button>
          </p>
          <button type="button" className="tp-primary" onClick={() => void decide('allow')} disabled={!ready || busy !== null}>
            {busy === 'allow' ? 'Connecting…' : ready ? 'Allow' : 'Finishing sign-in…'}
          </button>
          <button type="button" className="tp-secondary" onClick={() => void decide('deny')} disabled={busy !== null}>Cancel</button>
        </>
      )}

      <p className="tp-fine">Read-only. Disconnect any time by removing Trace from {client.name}. <Link href="/privacy-policy">Privacy</Link></p>
    </OAuthShell>
  );
}

/** Consent-specific additions to TRACE_FORM_PAGE_CSS; scoped to `.tp.oa`. */
const css = `
.tp.oa .tp-sub{margin-bottom:24px}
.tp.oa .oa-warn{margin:-8px 0 22px;padding:12px 14px;border-radius:10px;background:#fff7e0;color:#5c4400;font-size:14px;line-height:1.5}
.tp.oa .oa-perms{list-style:none;padding:0;margin:0 0 18px;display:grid;gap:12px}
.tp.oa .oa-perms li{display:flex;gap:12px;font-size:15.5px;line-height:1.45;color:var(--ink)}
.tp.oa .oa-yes,.tp.oa .oa-no{flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;font-size:13px;font-weight:700;line-height:1}
.tp.oa .oa-yes{background:var(--tint);color:var(--blue)}
.tp.oa .oa-no{background:#f1f1f4;color:var(--faint)}
.tp.oa .oa-email{margin:0 0 22px}
.tp.oa .oa-email.muted{background:#f6f6f8;color:var(--dim)}
.tp.oa .tp-check span{color:var(--ink);font-size:15px}
.tp.oa .oa-return{margin:0 0 4px}
.tp.oa .oa-account{margin:0 0 14px;font-size:15px;color:var(--dim);display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;overflow-wrap:anywhere}
.tp.oa .oa-account strong{color:var(--ink);font-weight:600}
.tp.oa .oa-account .tp-link{font-size:14px}
`;
