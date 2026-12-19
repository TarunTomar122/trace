"use client";

import { useState, type KeyboardEvent } from 'react';
import { Check, Copy } from 'lucide-react';
import { TRACE_MCP_URL } from '@/lib/oauth-config';

const cursorConfig = `{
  "mcpServers": {
    "trace": {
      "url": "${TRACE_MCP_URL}"
    }
  }
}`;

// Cursor's one-click install link: the server config, base64-encoded.
const cursorInstallLink = `cursor://anysphere.cursor-deeplink/mcp/install?name=trace&config=${encodeURIComponent(btoa(JSON.stringify({ url: TRACE_MCP_URL })))}`;

type ClientGuide = {
  name: string;
  note?: string;
  /** One line before the code when there are no steps. */
  intro?: string;
  steps?: string[];
  code?: string;
  after?: string;
  link?: { href: string; label: string };
};

const guides: ClientGuide[] = [
  {
    name: 'Claude',
    note: 'Web and desktop',
    steps: [
      'Open Connectors: Customize in the sidebar, or Settings → Connectors on some versions.',
      'Click + Add, then “Add custom connector”.',
      'Name it Trace, paste the URL and click Continue.',
    ],
    code: TRACE_MCP_URL,
  },
  {
    name: 'ChatGPT',
    note: 'Paid plans, developer mode',
    steps: [
      'Turn on Developer mode: Settings → Security and login (older versions: Settings → Apps → Advanced settings).',
      'Open Plugins (or Apps) and click + or Create.',
      'Name it Trace, paste the URL and click Create.',
    ],
    code: TRACE_MCP_URL,
  },
  {
    name: 'Claude Code',
    intro: 'Run this in your terminal.',
    code: `claude mcp add --transport http trace ${TRACE_MCP_URL}`,
    after: 'Then run /mcp, pick trace and sign in.',
  },
  {
    name: 'Cursor',
    intro: 'Add this to ~/.cursor/mcp.json.',
    code: cursorConfig,
    link: { href: cursorInstallLink, label: 'Or add to Cursor in one click' },
  },
  {
    name: 'Codex',
    intro: 'Run this in your terminal.',
    code: `codex mcp add trace --url ${TRACE_MCP_URL}`,
    after: 'If no browser opens, run codex mcp login trace.',
  },
  {
    name: 'Gemini CLI',
    intro: 'Run this in your terminal.',
    code: `gemini mcp add --transport http trace ${TRACE_MCP_URL}`,
    after: 'If it asks, run /mcp auth trace inside Gemini CLI.',
  },
];

export function CopyButton({ value, label = 'Copy', dark = false }: { value: string; label?: string; dark?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={`ag-copy${dark ? ' on-dark' : ''}`}
      aria-label={`${label}: ${value.length > 60 ? `${value.slice(0, 60)}…` : value}`}
    >
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  );
}

/** The one thing to copy: the MCP server URL. */
export function McpUrlBox() {
  return (
    <div className="ag-urlbox">
      <code>{TRACE_MCP_URL}</code>
      <CopyButton value={TRACE_MCP_URL} label="Copy URL" />
    </div>
  );
}

/**
 * Setup steps for each app, one at a time behind a row of app names (tabs).
 * Every panel is in the HTML; the others are only hidden.
 */
export default function AgentConnectGuide() {
  const [active, setActive] = useState(0);

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = guides.length - 1;
    const next =
      event.key === 'ArrowRight' ? (active === last ? 0 : active + 1)
      : event.key === 'ArrowLeft' ? (active === 0 ? last : active - 1)
      : event.key === 'Home' ? 0
      : event.key === 'End' ? last
      : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`ag-tab-${next}`)?.focus();
  };

  return (
    <div className="ag-guide">
      <div role="tablist" aria-label="Your app" className="ag-tabs">
        {guides.map((guide, index) => (
          <button
            key={guide.name}
            type="button"
            role="tab"
            id={`ag-tab-${index}`}
            aria-controls={`ag-panel-${index}`}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={onKeyDown}
          >
            {guide.name}
          </button>
        ))}
      </div>
      {guides.map((guide, index) => (
        <div
          key={guide.name}
          role="tabpanel"
          id={`ag-panel-${index}`}
          aria-labelledby={`ag-tab-${index}`}
          hidden={index !== active}
          className="ag-tabpanel"
        >
          <div className="ag-tabcopy">
            <h3>{guide.name}</h3>
            {guide.note ? <p className="ag-note">{guide.note}</p> : null}
            {guide.steps ? (
              <ol className="ag-steplist">
                {guide.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
            ) : guide.intro ? (
              <p className="ag-steptext">{guide.intro}</p>
            ) : null}
          </div>
          <div>
            {guide.code ? (
              <div className="codeblock">
                <div className="ag-codebar"><CopyButton value={guide.code} dark /></div>
                <pre>{guide.code}</pre>
              </div>
            ) : null}
            {guide.after ? <p className="ag-after">{guide.after}</p> : null}
            {guide.link ? <a href={guide.link.href} className="tlink ag-after">{guide.link.label}</a> : null}
          </div>
        </div>
      ))}
    </div>
  );
}
