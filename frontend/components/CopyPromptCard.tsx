'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const AGENT_PROMPT = `Add the Trace MCP server for me.

1. Add a remote MCP server named "trace" with URL https://www.yourtrace.online/api/mcp (Streamable HTTP), using my client's native MCP setup.
2. There is no API key: Trace uses OAuth. When the connection needs it, I'll sign in with Google in my browser and click Allow.
3. Verify it works by fetching today's top 3 tech stories from Trace and summarizing each in one line.

Notes: the server is read-only. Machine-readable setup docs: https://www.yourtrace.online/agents/llms.txt`;

export default function CopyPromptCard() {
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(AGENT_PROMPT);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = AGENT_PROMPT;
      document.body.appendChild(ta);
      ta.select();
      try {
        if (!document.execCommand('copy')) throw new Error('Copy unavailable');
      } catch {
        setCopied(false);
        setCopyFailed(true);
        return;
      } finally {
        ta.remove();
      }
    }
    setCopyFailed(false);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="ag-prompt">
      <div className="ag-prompt-copy">
        <h3>Or let your agent add Trace itself</h3>
        <p className="body">
          Paste this into Claude Code, Codex, Cursor or Gemini CLI. It adds the server; you sign in once when it connects.
        </p>
        <button type="button" onClick={copy} className="btn">
          {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
          <span aria-live="polite">{copied ? 'Copied' : 'Copy prompt'}</span>
        </button>
        {copyFailed && <p role="alert">Select the prompt and copy it manually.</p>}
      </div>
      <div className="codeblock">
        <pre>{AGENT_PROMPT}</pre>
      </div>
    </div>
  );
}
