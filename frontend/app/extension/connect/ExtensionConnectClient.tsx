"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { TRACE_FORM_PAGE_CSS } from '@/lib/trace-form-page-css';
import Image from 'next/image';

type Status = 'idle' | 'connecting' | 'connected' | 'error';

export default function ExtensionConnectClient({
  extensionId,
  checkout,
}: {
  extensionId: string;
  checkout: boolean;
}) {
  const { user, loading, signInWithGoogle } = useAuth();
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const started = useRef(false);

  const connect = useCallback(async () => {
    if (!user || !/^[a-p]{32}$/.test(extensionId) || started.current) return;
    started.current = true;
    setStatus('connecting');
    try {
      const idToken = await user.getIdToken();
      const response = await fetch('/api/extension/session', {
        method: 'POST',
        headers: { Authorization: `Bearer ${idToken}` },
      });
      if (!response.ok) throw new Error('Could not create an extension session');
      const session = await response.json() as { token: string; expiresAt: string };
      const runtime = (window as typeof window & {
        chrome?: { runtime?: { sendMessage?: (...args: unknown[]) => void; lastError?: { message?: string } } };
      }).chrome?.runtime;
      if (!runtime?.sendMessage) throw new Error('Open this page from the Trace extension');
      await new Promise<void>((resolve, reject) => {
        runtime.sendMessage?.(extensionId, {
          type: 'TRACE_EXTENSION_SESSION',
          token: session.token,
          expiresAt: session.expiresAt,
        }, (result: { ok?: boolean } | undefined) => {
          const error = runtime.lastError?.message;
          if (error || !result?.ok) reject(new Error(error || 'Trace extension did not respond'));
          else resolve();
        });
      });
      setStatus('connected');
      if (checkout) window.location.assign('/feed');
    } catch (error) {
      started.current = false;
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Could not connect Trace');
    }
  }, [checkout, extensionId, user]);

  useEffect(() => {
    if (!loading && user) void connect();
  }, [connect, loading, user]);

  const signIn = async () => {
    setMessage('');
    const result = await signInWithGoogle(checkout ? 'checkout' : 'read', { rememberIntent: false });
    if (result.status === 'error') {
      setStatus('error');
      setMessage(result.message);
    }
  };

  const connected = status === 'connected';

  return (
    <main className={`tp ${HOME_FONT_VARS}`}>
      <style>{TRACE_FORM_PAGE_CSS}</style>
      <section className="tp-card">
        <p className="tp-logo">
          <Image src="/trace.webp" alt="" width={26} height={26} priority />
          <span>Trace</span>
        </p>
        <p className="tp-label">Chrome extension</p>
        <h1 className="tp-title">{connected ? <>Trace is <em>connected</em>.</> : 'Connect Trace to Chrome.'}</h1>
        <p className="tp-sub">
          One Google account keeps your saved stories in sync with the web feed.
        </p>
        {status === 'error' && <p className="tp-error" role="alert">{message}</p>}
        {status === 'error' && user && (
          <button type="button" onClick={() => void connect()} className="tp-primary">Try again</button>
        )}
        {!user && !loading && (
          <button type="button" onClick={() => void signIn()} className="tp-primary">
            Continue with Google
          </button>
        )}
        {(loading || status === 'connecting') && (
          <p className="tp-status" role="status"><span className="tp-spin" aria-hidden="true" />Connecting…</p>
        )}
        {connected && !checkout && <p className="tp-panel" role="status">All set. You can close this tab.</p>}
      </section>
    </main>
  );
}
