'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

/** "2026-12-16" -> "Wednesday, 16 December 2026". Parsed as a calendar date, so every time zone (and the server) agrees. */
export function editionDateLabel(feedDate: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(feedDate || '');
  if (!m) return '';
  const date = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== feedDate) return '';
  return new Intl.DateTimeFormat('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(date);
}

/** The dated masthead over the feed: edition date, the page title and the pen-and-ink skyline. */
export function EditionMasthead({ title, feedDate }: { title: string; feedDate: string }) {
  const [artFailed, setArtFailed] = useState(false);
  const date = editionDateLabel(feedDate);
  return (
    <div className="edition">
      <div className="edition-text">
        {date ? <p className="edition-date"><time dateTime={feedDate}>{date}</time></p> : null}
        <h1>{title}</h1>
      </div>
      {artFailed ? null : (
        <Image
          className="edition-art"
          src="/feed/edition-skyline.webp"
          width={2400}
          height={736}
          sizes="(max-width: 680px) 43vw, 315px"
          loading="eager"
          alt=""
          aria-hidden="true"
          decoding="async"
          onError={() => setArtFailed(true)}
        />
      )}
    </div>
  );
}

/** About, Privacy and Contact, under the sidebar and at the end of the list on phones. */
export function FeedFootLinks() {
  return (
    <p className="side-foot">
      <Link href="/about">About</Link> · <Link href="/privacy-policy">Privacy</Link> · <Link href="/contact">Contact</Link>
    </p>
  );
}
