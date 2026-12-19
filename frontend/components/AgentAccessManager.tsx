"use client";

import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, KeyRound, Loader2, RotateCw, Trash2 } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

type KeyStatus = {
  configured: boolean;
  tokenPrefix?: string | null;
  createdAt?: string | null;
};

export default function AgentAccessManager() {
  const { user, loading, signInWithGoogle } = useAuth();
  const [status, setStatus] = useState<KeyStatus | null>(null);
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState<'key' | 'prompt' | null>(null);

  const setupPrompt = useMemo(() => token ? `Connect this agent to Trace as a read-only MCP server.

Server URL: https://www.yourtrace.online/api/mcp
Authorization header: Bearer ${token}

Store the key securely as TRACE_AGENT_KEY. Never commit or print it. After setup, call get_daily_tech_brief and show me today's top tech news, builds, and conversations. Tell me once the connection is verified.` : '', [token]);

  useEffect(() => {
    if (!user) {
      setStatus(null);
      return;
    }
    let cancelled = false;
    void user.getIdToken().then((idToken) => fetch('/api/agents/key', {
      headers: { Authorization: `Bearer ${idToken}` },
      cache: 'no-store',
    })).then(async (response) => {
      if (!response.ok) throw new Error('Could not load Agent Key status');
      const next = await response.json() as KeyStatus;
      if (!cancelled) setStatus(next);
    }).catch((reason) => {
      if (!cancelled) setError(reason instanceof Error ? reason.message : 'Could not load Agent Key status');
    });
    return () => { cancelled = true; };
  }, [user]);

  const createKey = async () => {
    if (!user) return;
    if (status?.configured && !window.confirm('Rotate your Agent Key? Your existing agent connection will stop working immediately.')) return;
    setBusy(true);
    setError('');
    try {
      const idToken = await user.getIdToken();
      const response = await fetch('/api/agents/key', {
        method: 'POST',
        headers: { Authorization: `Bearer ${idToken}` },
      });
      const body = await response.json() as { token?: string; error?: string };
      if (!response.ok || !body.token) throw new Error(body.error || 'Could not create Agent Key');
      setToken(body.token);
      setStatus({ configured: true, tokenPrefix: body.token.slice(0, 18), createdAt: new Date().toISOString() });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not create Agent Key');
    } finally {
      setBusy(false);
    }
  };

  const revokeKey = async () => {
    if (!user || !window.confirm('Revoke Agent Access? Connected agents will stop working immediately.')) return;
    setBusy(true);
    setError('');
    try {
      const idToken = await user.getIdToken();
      const response = await fetch('/api/agents/key', {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${idToken}` },
      });
      if (!response.ok) throw new Error('Could not revoke Agent Access');
      setToken('');
      setStatus({ configured: false });
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not revoke Agent Access');
    } finally {
      setBusy(false);
    }
  };

  const copy = async (value: string, kind: 'key' | 'prompt') => {
    try {
      await navigator.clipboard.writeText(value);
      setError('');
      setCopied(kind);
      window.setTimeout(() => setCopied(null), 1800);
    } catch {
      setCopied(null);
      setError('Couldn’t access the clipboard. Select the text and copy it manually.');
    }
  };

  if (loading) {
    return (
      <div className="ag-key">
        <p className="body" role="status">Checking your sign-in…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="ag-key">
        <h3>Sign in to create your Agent Key</h3>
        <p className="body">The key is read-only and belongs to your Trace account. Agent Access is free.</p>
        <div className="btns">
          <button type="button" onClick={() => void signInWithGoogle('read')} className="btn">Sign in with Google</button>
        </div>
      </div>
    );
  }

  return (
    <div className="ag-key">
      <div className="ag-key-head">
        <div>
          <span className="label">Agent Key · read only</span>
          <h3>{status?.configured ? 'Agent Access is ready' : 'Create your Agent Key'}</h3>
          <p className="body">One active key per account. Rotating it immediately invalidates the old key.</p>
        </div>
        {status?.configured && <span className="ag-active">Active</span>}
      </div>

      {token && (
        <div className="ag-secret">
          <p><strong>Copy this key now.</strong> Trace will not show it again.</p>
          <div className="ag-secret-row">
            <code>{token}</code>
            <button type="button" onClick={() => copy(token, 'key')} className="ag-copy on-dark">
              {copied === 'key' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span aria-live="polite">{copied === 'key' ? 'Copied' : 'Copy key'}</span>
            </button>
          </div>
        </div>
      )}

      {token && (
        <div className="ag-setup">
          <div className="ag-setup-head">
            <p>Fastest setup: paste this into your agent</p>
            <button type="button" onClick={() => copy(setupPrompt, 'prompt')} className="ag-copy">
              {copied === 'prompt' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span aria-live="polite">{copied === 'prompt' ? 'Copied' : 'Copy prompt'}</span>
            </button>
          </div>
          <div className="codeblock"><pre>{setupPrompt}</pre></div>
        </div>
      )}

      {error && <p className="ag-error" role="alert">{error}</p>}
      <div className="btns">
        <button type="button" onClick={createKey} disabled={busy} className="btn">
          {busy ? <Loader2 size={15} className="ag-spin" aria-hidden="true" /> : status?.configured ? <RotateCw size={15} aria-hidden="true" /> : <KeyRound size={15} aria-hidden="true" />}
          {status?.configured ? 'Rotate key' : 'Create Agent Key'}
        </button>
        {status?.configured && (
          <button type="button" onClick={revokeKey} disabled={busy} className="btn ag-danger"><Trash2 size={15} aria-hidden="true" />Revoke this key</button>
        )}
      </div>
    </div>
  );
}
