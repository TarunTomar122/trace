'use client';

import { Fragment, useState } from 'react';
import { EXAMPLE_STORY as STORY } from '@/lib/example-story';
import Image from 'next/image';
import { LANDING_SOURCES_CSS } from '@/lib/landing-sources-css';

/**
 * "How Trace works": one real five-source story from the approved mockup
 * (16 Dec 2026). The example window switches between Trace's summary (default)
 * and the five original headlines, which are the links out (#lp-sources). The
 * copy's one text button switches them; a polite live region announces the change.
 * Styles: lib/landing-sources-css.ts (layout of .how/.copy: trace-landing-css).
 */
function initial(name: string) {
  return name.replace(/^The /, '')[0];
}

/** Marks the words every headline shares, so the repetition shows at a glance. */
function Headline({ text }: { text: string }) {
  const parts = text.split(/(Mac minis?)/i);
  return (
    <>
      {parts.map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>))}
    </>
  );
}

export default function LandingSourcesSample() {
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const show = (next: boolean) => {
    setOpen(next);
    setTouched(true);
  };

  return (
    <div className="wrap block how">
      <style>{LANDING_SOURCES_CSS}</style>
      <div className="copy">
        <span className="label">How Trace works</span>
        <h2>That’s four tabs<br />you can <em>close.</em></h2>
        <p>
          Five sites wrote about Apple making Mac minis in Texas. We read all five. You get the good bits in two
          sentences, with the links to prove it.
        </p>
        <button type="button" aria-controls="lp-sources" aria-expanded={open} onClick={() => show(!open)}>
          {open ? 'Back to the summary' : 'See all five sources'}
        </button>
      </div>

      <div className="lss" data-view={open ? 'sources' : 'summary'}>
        <div className="lss-window">
          <div className="lss-tabs" aria-hidden="true">
            <span className="lss-tab lss-tab-trace">
              <Image src="/trace.webp" width={16} height={16} alt="" />
              <span className="lss-tab-name">Trace</span>
            </span>
            {STORY.sources.map((source) => (
              <span key={source.url} className="lss-tab lss-tab-src">
                <i className="lss-mono">{initial(source.name)}</i>
                <span className="lss-tab-name">{source.name}</span>
                <span className="lss-x">×</span>
              </span>
            ))}
            <span className="lss-closed">4 tabs closed</span>
          </div>

          <div className="lss-panes">
            <article className="lss-pane lss-summary" inert={open}>
              <p className="lss-meta">
                <span>{STORY.date}</span> · 5 sources
              </p>
              <h3 className="lss-title">{STORY.title}</h3>
              <p className="lss-text">{STORY.summary}</p>
              <p className="lss-byline">
                <span className="lss-stack" aria-hidden="true">
                  {STORY.sources.map((source) => (
                    <i key={source.url} className="lss-mono">{initial(source.name)}</i>
                  ))}
                </span>
                <span>The Verge, Engadget, CNBC, MacRumors &amp; 9to5Mac</span>
              </p>
            </article>

            <div id="lp-sources" className="lss-pane lss-reports" inert={!open}>
              <p className="lss-meta">
                <span>The original headlines</span>
              </p>
              <ol>
                {STORY.sources.map((source) => (
                  <li key={source.url}>
                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                      <span className="lss-outlet">
                        <i className="lss-mono" aria-hidden="true">{initial(source.name)}</i>
                        {source.name}
                      </span>
                      <span className="lss-hl">
                        <Headline text={source.title} />
                      </span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {touched ? (open ? 'Showing the five original headlines.' : 'Showing the Trace summary.') : ''}
        </p>
      </div>
    </div>
  );
}
