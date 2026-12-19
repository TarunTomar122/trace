import { CONTACT_EMAIL } from '@/lib/site-links';
import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPageShell, { type LegalSection } from '@/components/LegalPageShell';
import { DEFAULT_OPEN_GRAPH } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Privacy Policy — Trace',
  description:
    'Learn how Trace collects, uses, and protects your personal data. Our privacy policy explains your rights and how we safeguard your information.',
  alternates: {
    canonical: 'https://www.yourtrace.online/privacy-policy',
  },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: 'Privacy Policy — Trace',
    description:
      'Learn how Trace collects, uses, and protects your personal data. Our privacy policy explains your rights and how we safeguard your information.',
    url: 'https://www.yourtrace.online/privacy-policy',
    type: 'website',
  },
};

const SECTIONS: LegalSection[] = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'information-we-collect', label: 'Information We Collect' },
  { id: 'how-we-use-your-information', label: 'How We Use Your Information' },
  { id: 'ai-agent-connections', label: 'AI Agent Connections' },
  { id: 'data-sharing', label: 'Data Sharing and Disclosure' },
  { id: 'data-security', label: 'Data Security' },
  { id: 'your-rights', label: 'Your Rights' },
  { id: 'payments', label: 'Payments and Billing' },
  { id: 'cookies', label: 'Cookies and Tracking' },
  { id: 'children', label: 'Children’s Privacy' },
  { id: 'changes', label: 'Changes to This Policy' },
  { id: 'contact', label: 'Contact Us' },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageShell
      activeTab="privacy"
      title="Privacy Policy"
      subtitle="How we collect, use, and protect your data."
      updated="October 14, 2026"
      sections={SECTIONS}
    >
      <section id="introduction">
        <h2>Introduction</h2>
        <p>
          Welcome to Trace. We respect your privacy and are committed to protecting your personal data.
          This privacy policy explains how we collect, use, disclose, and safeguard your information when
          you use our service.
        </p>
      </section>

      <section id="information-we-collect">
        <h2>Information We Collect</h2>
        <h3>Personal Information</h3>
        <p>When you sign in with Google, we collect:</p>
        <ul>
          <li>Your name</li>
          <li>Email address</li>
          <li>Profile picture</li>
          <li>Google account ID</li>
        </ul>

        <h3>Profile Information</h3>
        <p>You may provide us with:</p>
        <ul>
          <li>Your interests and preferences</li>
          <li>Learning goals</li>
          <li>Content preferences</li>
          <li>Hobbies and professional information</li>
        </ul>

        <h3>Usage Data</h3>
        <p>We automatically collect:</p>
        <ul>
          <li>Interaction data (content you like, skip, or bookmark)</li>
          <li>Reading/viewing patterns</li>
          <li>Time spent on different content types</li>
          <li>Device and browser information</li>
          <li>IP address and general location</li>
        </ul>
      </section>

      <section id="how-we-use-your-information">
        <h2>How We Use Your Information</h2>
        <p>We use your information to:</p>
        <ul>
          <li>Provide and personalize your content feed</li>
          <li>Improve our AI algorithms and content curation</li>
          <li>Understand your preferences and adapt to your interests</li>
          <li>Communicate with you about service updates</li>
          <li>Send you the Trace Daily email while you are subscribed</li>
          <li>Analyze and improve our service</li>
          <li>Ensure security and prevent fraud</li>
          <li>Comply with legal obligations</li>
        </ul>
      </section>

      <section id="ai-agent-connections">
        <h2>AI Agent Connections</h2>
        <p>
          When you connect an AI app such as Claude, ChatGPT or Cursor to Trace&apos;s MCP server, you sign in
          with Google and approve that app. We store the app&apos;s name and the addresses it registered, a record
          of your approval (which app and when), and a one-way hash of each sign-in code, access token and
          refresh token (never the tokens themselves), so we can check its requests. Access tokens last an hour. Removing Trace from the app deletes its sign-in there, and a
          sign-in left unused for 90 days stops working. The app can read Trace Daily; it cannot change your account.
          What the app does with it is covered by that app&apos;s own privacy policy.
        </p>
        <p>
          The approval page also offers the Trace Daily email (a box, ticked by default). If your daily email is off,
          connecting leaves it off.
          Every email has a one-click unsubscribe link, and unsubscribing does not affect your agent&apos;s access.
        </p>
      </section>

      <section id="data-sharing">
        <h2>Data Sharing and Disclosure</h2>
        <p>We do not sell your personal information. We may share your data with:</p>
        <ul>
          <li><strong>Service Providers:</strong> Third-party services that help us operate (e.g., Firebase, cloud hosting)</li>
          <li><strong>Analytics Partners:</strong> To understand usage patterns (anonymized where possible)</li>
          <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
        </ul>
      </section>

      <section id="data-security">
        <h2>Data Security</h2>
        <p>
          We implement appropriate technical and organizational measures to protect your personal data.
          However, no method of transmission over the internet is 100% secure. While we strive to protect
          your information, we cannot guarantee absolute security.
        </p>
      </section>

      <section id="your-rights">
        <h2>Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access your personal data</li>
          <li>Correct inaccurate data</li>
          <li>Request deletion of your data</li>
          <li>Export your data</li>
          <li>Opt out of certain data collection</li>
          <li>Withdraw consent at any time</li>
        </ul>
        <p>
          To exercise these rights, please contact us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>

      <section id="payments">
        <h2>Payments and Billing</h2>
        <p>
          The Trace web app is free. Paid items are limited to subscriptions bought earlier and sponsored tool placements.
          All billing is handled securely through the respective platform (Google Play or Dodo Payments for web).
        </p>
        <p>
          <strong>Cancellation:</strong> You may cancel an existing subscription at any time through your Google Play account settings
          or from your Trace profile. Cancellation takes effect at the end of the current billing period.
        </p>
        <p>
          <strong>Billing Data:</strong> We do not store your payment card details. All payment processing is handled by
          Google Play Billing or our web payment processor.
        </p>
      </section>

      <section id="cookies">
        <h2>Cookies and Tracking</h2>
        <p>
          We use cookies and similar tracking technologies to maintain your session, remember your preferences,
          and analyze usage patterns. You can control cookies through your browser settings.
        </p>
      </section>

      <section id="children">
        <h2>Children&apos;s Privacy</h2>
        <p>
          Our service is not intended for children under 13 years of age. We do not knowingly collect personal
          information from children under 13. If you believe we have collected such information, please contact us.
        </p>
      </section>

      <section id="changes">
        <h2>Changes to This Policy</h2>
        <p>
          We may update this privacy policy from time to time. We will notify you of significant changes by
          posting the new policy on this page and updating the &quot;Last Updated&quot; date.
        </p>
      </section>

      <section id="contact" className="tp-aside">
        <h2>Contact Us</h2>
        <p>
          If you have questions or concerns about this privacy policy, please contact us:
        </p>
        <p><strong>Email:</strong>{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>

      <p className="tp-end">
        By using Trace, you acknowledge that you have read and understood this Privacy Policy.
      </p>
      <p className="tp-related">
        More from Trace: <Link href="/blog">Research</Link><Link href="/compare">Compare</Link>
      </p>
    </LegalPageShell>
  );
}
