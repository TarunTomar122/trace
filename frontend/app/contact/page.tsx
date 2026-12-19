import { CONTACT_EMAIL } from '@/lib/site-links';
import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPageShell from '@/components/LegalPageShell';
import { DEFAULT_OPEN_GRAPH } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Contact — Trace',
  description:
    'Get in touch with the Trace team. Have questions, feedback, or need help? We are here to help.',
  alternates: {
    canonical: 'https://www.yourtrace.online/contact',
  },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: 'Contact — Trace',
    description:
      'Get in touch with the Trace team. Have questions, feedback, or need help? We are here to help.',
    url: 'https://www.yourtrace.online/contact',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <LegalPageShell
      activeTab="contact"
      title={<>Contact <em>us</em></>}
      subtitle="Questions, feedback, or help — we're here."
    >
      <section aria-label="Ways to reach us" className="tp-ways">
        <a href={`mailto:${CONTACT_EMAIL}`}>
          <span>Email</span>
          <strong>{CONTACT_EMAIL}</strong>
        </a>
        <a href="https://x.com/tarat_211" target="_blank" rel="noopener noreferrer">
          <span>Twitter / X</span>
          <strong>@tarat_211</strong>
        </a>
        <a href="https://github.com/TarunTomar122" target="_blank" rel="noopener noreferrer">
          <span>GitHub</span>
          <strong>TarunTomar122</strong>
        </a>
      </section>

      <section className="tp-aside">
        <h2>Existing subscribers</h2>
        <p>
          To cancel on Android, use{' '}
          <strong>Google Play &gt; Account &gt; Subscriptions</strong>.
          For web subscriptions, use your{' '}
          <a href="/feed?tab=profile">profile page</a>.
        </p>
      </section>

      <section>
        <h2>What to include</h2>
        <p>
          For product problems, include the page you were using, what you expected to happen,
          and the browser or Android version involved. For billing questions, send the email
          attached to your Trace account, but never send a password or full payment-card
          details. We use the information only to investigate your request and may ask for a
          screenshot when the issue cannot be reproduced from the description alone.
        </p>
        <p>
          Email is the best route for account, privacy, and subscription requests. X and GitHub
          are useful for public feedback, feature ideas, or technical reports that do not
          contain personal account information. Most messages receive a reply within a few
          business days.
        </p>
      </section>

      <p className="tp-related">
        More from Trace: <Link href="/blog">Guides</Link>
      </p>
    </LegalPageShell>
  );
}
