import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, X } from 'lucide-react';
import PublicHeader from '@/components/PublicHeader';
import Footer from '@/components/Footer';
import LandingHeroSignup from '@/components/feed-v2/LandingHeroSignup';
import LandingDeliveryTime from '@/components/feed-v2/LandingDeliveryTime';
import AgentAccessManager from '@/components/AgentAccessManager';
import AgentConnectGuide, { CopyButton, McpUrlBox } from '@/components/AgentConnectGuide';
import CopyPromptCard from '@/components/CopyPromptCard';
import { AuthProvider } from '@/contexts/AuthContext';
import { EDITORIAL_CSS } from '@/lib/editorial-pages-css';
import { AGENTS_CSS } from '@/lib/agents-css';
import { EXAMPLE_STORY } from '@/lib/example-story';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { OG_IMAGE_URL } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Trace for AI Agents | Live Tech News MCP Server',
  description: 'Paste one URL into Claude, ChatGPT, Cursor, Claude Code, Codex or Gemini CLI and your agent reads today’s tech news, builds and conversations. Sign in with Google; no key to copy.',
  alternates: { canonical: 'https://www.yourtrace.online/agents' },
  openGraph: {
    title: 'Give your AI agent a live read on tech',
    description: 'One URL, one sign-in: structured tech news, builds, and conversations through a read-only Trace MCP server.',
    url: 'https://www.yourtrace.online/agents',
    type: 'website',
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: 'Trace live tech news for AI agents',
      },
    ],
  },
};

const tools = [
  ['get_daily_tech_brief', 'Top news, builds and conversations in one answer'],
  ['get_top_tech_news', 'The biggest technology and AI stories, grouped across sources'],
  ['get_latest_builds', 'Open-source projects, launches and developer tools'],
  ['get_tech_conversations', 'Technical discussions worth paying attention to'],
] as const;

const codexKeyCommand = `export TRACE_AGENT_KEY="your_key_here"
codex mcp add trace \\
  --url https://www.yourtrace.online/api/mcp \\
  --bearer-token-env-var TRACE_AGENT_KEY`;

const headerConfig = `{
  "mcpServers": {
    "trace": {
      "url": "https://www.yourtrace.online/api/mcp",
      "headers": {
        "Authorization": "Bearer \${TRACE_AGENT_KEY}"
      }
    }
  }
}`;

const restExample = `curl "https://www.yourtrace.online/api/agents/brief?limit=8" \\
  -H "Authorization: Bearer $TRACE_AGENT_KEY"`;

const skillInstall = `mkdir -p ~/.claude/skills/trace-tech-brief
curl -fsSL -o ~/.claude/skills/trace-tech-brief/SKILL.md \\
  https://www.yourtrace.online/agents/skill.md`;

const SAMPLE_QUESTION = 'What happened in tech today?';

export default function AgentsPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'Connect an AI agent to Trace',
    description: 'Setup guide for the Trace read-only MCP server: paste the URL, sign in with Google, click Allow.',
    url: 'https://www.yourtrace.online/agents',
    publisher: { '@type': 'Organization', name: 'Trace' },
  };
  const [lead, ...rest] = EXAMPLE_STORY.sources;

  return (
    <div className={`ed ag ${HOME_FONT_VARS}`}>
      <style>{EDITORIAL_CSS}</style>
      <style>{AGENTS_CSS}</style>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PublicHeader subscribeHref="#join" />
      <AuthProvider>
      <main>
        <section className="wrap hero ag-hero" aria-labelledby="agents-title">
          <div>
            <span className="label">Trace for AI agents · free, read-only</span>
            <h1 id="agents-title">Ask your agent what <em>happened</em> in tech today.</h1>
            <p className="lede">
              Paste one URL into Claude, ChatGPT, Cursor, Claude Code, Codex or Gemini CLI. Sign in with Google, click Allow,
              and your agent can read today’s top tech stories, notable builds and the conversations around them. No key to copy.
            </p>
            <div className="ag-url"><McpUrlBox /></div>
            <p className="ag-hero-fine">Read-only. It can’t change your account, post or buy anything.</p>
          </div>

          <figure className="ag-chat" aria-label="An example conversation">
            <p className="ag-ask">{SAMPLE_QUESTION}</p>
            <div className="ag-reply">
              <p className="ag-tool"><code>get_daily_tech_brief</code> · Trace</p>
              <p>
                The biggest story: <strong>Apple has started shipping Mac minis assembled in Texas.</strong>{' '}
                Foxconn handles final assembly in Houston, and the first units reach US customers next week.
                Apple hasn’t said how much production will move.
              </p>
              <p className="ag-cite">
                Sources: <a href={lead.url} target="_blank" rel="noopener noreferrer">{lead.name}<span className="sr-only"> (opens in a new tab)</span></a>
                {rest.map((source) => (
                  <span key={source.url}>
                    , <a href={source.url} target="_blank" rel="noopener noreferrer">{source.name}<span className="sr-only"> (opens in a new tab)</span></a>
                  </span>
                ))}
              </p>
            </div>
            <figcaption>An example answer built from Trace’s {EXAMPLE_STORY.date} edition.</figcaption>
          </figure>
        </section>

        <section className="wash" id="connect" aria-labelledby="connect-title">
          <div className="wrap block">
            <div className="ag-head">
              <span className="label">Step 1 of 3</span>
              <h2 id="connect-title">Paste the URL into your <em>app.</em></h2>
              <p className="body">Any MCP client that supports remote servers works. Most only need <code>{'https://www.yourtrace.online/api/mcp'}</code>. Pick yours:</p>
            </div>
            <AgentConnectGuide />
            <CopyPromptCard />
          </div>
        </section>

        <section className="wrap block ag-two" id="sign-in" aria-labelledby="sign-in-title">
          <div>
            <span className="label">Step 2 of 3</span>
            <h2 id="sign-in-title">Sign in <em>once.</em></h2>
            <ol className="ag-signin">
              <li><span className="ag-n" aria-hidden="true">1</span><div><h3>Your app opens a Trace page</h3><p className="body">In your browser, the first time it connects.</p></div></li>
              <li><span className="ag-n" aria-hidden="true">2</span><div><h3>Sign in with Google</h3><p className="body">New to Trace? That creates your free account.</p></div></li>
              <li><span className="ag-n" aria-hidden="true">3</span><div><h3>Click Allow</h3><p className="body">Your agent can now read Trace Daily. It can’t change anything, and it renews its own access.</p></div></li>
            </ol>
          </div>
          <div className="ag-side">
            <p className="body">
              <strong>The Allow page also offers the morning email.</strong> A box, ticked by default, sends you Trace Daily
              every day at <LandingDeliveryTime />. Unsubscribe from any email and your agent keeps access. If your daily
              email is already off, connecting leaves it off.
            </p>
            <p className="body">
              To disconnect, remove Trace from your app; that deletes its sign-in. Access tokens last an hour, and a sign-in
              unused for 90 days stops working.
            </p>
          </div>
        </section>

        <section className="wash" id="tools" aria-labelledby="tools-title">
          <div className="wrap block ag-two">
            <div>
              <span className="label">Step 3 of 3</span>
              <h2 id="tools-title">Then just <em>ask.</em></h2>
              <p className="lede ag-lede">
                “What happened in tech today?” “Any new open-source tools worth a look?” Your agent picks the tool. All four
                are read-only and return up to 20 items.
              </p>
              <ul className="ag-tools">
                {tools.map(([name, description]) => (
                  <li key={name}>
                    <code>{name}</code>
                    <span>{description}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="paper ag-skill" id="skill">
              <h3>A skill for personal agents</h3>
              <p className="body">
                Teach a personal agent when and how to fetch Trace Daily. Works in Claude Code and any agent that reads
                <code> SKILL.md</code> files.
              </p>
              <div className="codeblock">
                <div className="ag-codebar"><CopyButton value={skillInstall} dark /></div>
                <pre>{skillInstall}</pre>
              </div>
              <Link href="/agents/skill.md" className="tlink">Read the skill file</Link>
            </div>
          </div>
        </section>

        <section className="wrap block" id="agent-key" aria-labelledby="agent-key-title">
          <div className="ag-head">
            <span className="label">For bots and scripts</span>
            <h2 id="agent-key-title">No sign-in page? Use an <em>Agent Key.</em></h2>
            <p className="body">
              For bots, scripts and clients that can’t open a browser. Send the key as <code>Authorization: Bearer …</code> to the
              MCP server or the HTTPS brief endpoint. The URL above doesn’t need one.
            </p>
          </div>
          <div className="ag-keyrow">
            <AgentAccessManager />
            <details className="ag-configs">
              <summary>Configs that use an Agent Key</summary>
              <div className="ag-configs-list">
                <CodeCard title="Codex" code={codexKeyCommand} />
                <CodeCard title="MCP clients with headers" code={headerConfig} />
                <CodeCard title="Custom agents and bots (HTTPS)" code={restExample} />
                <p className="body">
                  <strong>Telegram, WhatsApp, Discord or Slack?</strong> Trace supplies the news; your bot decides where it goes.
                  Anything that can call MCP or HTTPS can fetch Trace Daily and post it to the channel you already use.
                </p>
              </div>
            </details>
          </div>
        </section>

        <section className="wash" aria-labelledby="access-title">
          <div className="wrap block">
            <div className="ag-head">
              <span className="label">Permissions</span>
              <h2 id="access-title">What the connection can <em>see.</em></h2>
            </div>
            <div className="ag-access">
              <div>
                <h3>Allowed</h3>
                <ul>
                  <li><Check size={18} strokeWidth={2.4} className="ag-yes" aria-hidden="true" />Today’s structured Trace feed</li>
                  <li><Check size={18} strokeWidth={2.4} className="ag-yes" aria-hidden="true" />Grouped news, builds and conversations</li>
                  <li><Check size={18} strokeWidth={2.4} className="ag-yes" aria-hidden="true" />Summaries, timestamps and source links</li>
                </ul>
              </div>
              <div>
                <h3>Never allowed</h3>
                <ul>
                  <li><X size={18} strokeWidth={2.4} className="ag-no" aria-hidden="true" />Changing your Trace account</li>
                  <li><X size={18} strokeWidth={2.4} className="ag-no" aria-hidden="true" />Publishing, purchasing or writing data</li>
                  <li><X size={18} strokeWidth={2.4} className="ag-no" aria-hidden="true" />Access after the key is revoked</li>
                </ul>
              </div>
            </div>
            <p className="body ag-text">
              Machine-readable setup notes: <Link href="/agents/llms.txt" className="prose-link">/agents/llms.txt</Link>.
              Details in the <Link href="/privacy-policy" className="prose-link">privacy policy</Link>.
            </p>
          </div>
        </section>

        <section className="wrap block join" id="join" aria-labelledby="join-title">
          <div>
            <h2 id="join-title">Want it in your <em>inbox</em> too?</h2>
            <p className="body">The same stories your agent reads, grouped and summed up in one five-minute morning email.</p>
          </div>
          <div>
            <LandingHeroSignup
              placement="box"
              source="agents"
              submitLabel="Get the daily brief"
              placeholder="Your email address"
              showFinePrint={false}
            />
            <small className="fine">
              Free every day at <LandingDeliveryTime />. Unsubscribe anytime.{' '}
              <Link href="/terms">Terms</Link> and <Link href="/privacy-policy">privacy</Link>.
            </small>
          </div>
        </section>
      </main>
      </AuthProvider>
      <Footer variant="landing" />
    </div>
  );
}

function CodeCard({ title, code }: { title: string; code: string }) {
  return (
    <div className="ag-codecard">
      <div className="ag-codecard-head">
        <p>{title}</p>
        <CopyButton value={code} />
      </div>
      <div className="codeblock"><pre>{code}</pre></div>
    </div>
  );
}
