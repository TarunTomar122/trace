import { CONTACT_EMAIL } from '@/lib/site-links';
import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPageShell, { type LegalSection } from '@/components/LegalPageShell';
import { DEFAULT_OPEN_GRAPH } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Terms of Service — Trace',
  description:
    'Read the Terms of Service for Trace, including acceptable use, payments, intellectual property, and disclaimers.',
  alternates: {
    canonical: 'https://www.yourtrace.online/terms',
  },
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: 'Terms of Service — Trace',
    description:
      'Read the Terms of Service for Trace, including acceptable use, payments, intellectual property, and disclaimers.',
    url: 'https://www.yourtrace.online/terms',
    type: 'website',
  },
};

const SECTIONS: LegalSection[] = [
  { id: 'acceptance', label: 'Acceptance of Terms' },
  { id: 'description', label: 'Description of Service' },
  { id: 'accounts', label: 'User Accounts' },
  { id: 'acceptable-use', label: 'Acceptable Use' },
  { id: 'content', label: 'Content' },
  { id: 'intellectual-property', label: 'Intellectual Property' },
  { id: 'payments', label: 'Free Access, Subscriptions, Sponsorships' },
  { id: 'availability', label: 'Service Availability' },
  { id: 'termination', label: 'Termination' },
  { id: 'disclaimers', label: 'Disclaimers' },
  { id: 'liability', label: 'Limitation of Liability' },
  { id: 'changes', label: 'Changes to Terms' },
  { id: 'contact', label: 'Contact Information' },
];

export default function TermsOfServicePage() {
  return (
    <LegalPageShell
      activeTab="terms"
      title="Terms of Service"
      subtitle="Your rights and responsibilities when using Trace."
      updated="September 19, 2026"
      sections={SECTIONS}
    >
      <section id="acceptance">
        <h2>Acceptance of Terms</h2>
        <p>
          By accessing or using Trace (&quot;the Service&quot;), you agree to be bound by these Terms of Service
          (&quot;Terms&quot;). If you do not agree to these Terms, please do not use the Service.
        </p>
      </section>

      <section id="description">
        <h2>Description of Service</h2>
        <p>
          Trace is a personalized content curation platform that uses artificial intelligence to deliver
          relevant content from various sources including YouTube, GitHub, research papers, and web articles.
          The Service adapts to your interests and learning patterns to provide a customized feed.
        </p>
      </section>

      <section id="accounts">
        <h2>User Accounts</h2>
        <h3>Registration</h3>
        <p>
          To use certain features of the Service, you must register using Google authentication. You agree to:
        </p>
        <ul>
          <li>Provide accurate and complete information</li>
          <li>Maintain the security of your account</li>
          <li>Notify us immediately of any unauthorized access</li>
          <li>Be responsible for all activities under your account</li>
        </ul>

        <h3>Eligibility</h3>
        <p>
          You must be at least 13 years old to use the Service. By using the Service, you represent that
          you meet this age requirement.
        </p>
      </section>

      <section id="acceptable-use">
        <h2>Acceptable Use</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Use the Service for any illegal purpose or in violation of any laws</li>
          <li>Attempt to gain unauthorized access to the Service or its systems</li>
          <li>Interfere with or disrupt the Service or servers</li>
          <li>Use automated means to access the Service without permission</li>
          <li>Impersonate any person or entity</li>
          <li>Collect or harvest information about other users</li>
          <li>Upload or transmit viruses or malicious code</li>
          <li>Abuse, harass, or harm other users</li>
        </ul>
      </section>

      <section id="content">
        <h2>Content</h2>
        <h3>Third-Party Content</h3>
        <p>
          The Service curates and links to content from third-party sources. We do not own, control, or
          endorse this content. You acknowledge that:
        </p>
        <ul>
          <li>Third-party content is subject to the terms and conditions of its source</li>
          <li>We are not responsible for the accuracy, legality, or availability of third-party content</li>
          <li>You use third-party content at your own risk</li>
        </ul>

        <h3>User Data</h3>
        <p>
          Your interactions, preferences, and profile information remain your property. By using the Service,
          you grant us a limited license to use this data to provide and improve the Service.
        </p>
      </section>

      <section id="intellectual-property">
        <h2>Intellectual Property</h2>
        <p>
          The Service, including its design, features, and functionality, is owned by Trace and protected by
          copyright, trademark, and other intellectual property laws. You may not:
        </p>
        <ul>
          <li>Copy, modify, or create derivative works of the Service</li>
          <li>Reverse engineer or attempt to extract source code</li>
          <li>Remove or alter any proprietary notices</li>
          <li>Use the Service&apos;s branding without permission</li>
        </ul>
      </section>

      <section id="payments">
        <h2>Free Access, Existing Subscriptions, and Sponsorships</h2>
        <p>
          The Trace web app is free for everyone, with every feature included.
        </p>
        <p>
          <strong>Existing subscriptions:</strong> Paid subscriptions bought earlier are being wound down. You may
          cancel at any time; cancellation takes effect at the end of the current billing period, and we do not provide refunds for unused portions.
          Payments are processed through Google Play Billing (Android) or our web payment processor.
        </p>
        <p>
          <strong>Sponsored placements:</strong> Sponsored tool placements are a paid service billed through our web
          payment processor.
        </p>
      </section>

      <section id="availability">
        <h2>Service Availability</h2>
        <p>
          We strive to provide continuous service but do not guarantee that the Service will be uninterrupted,
          secure, or error-free. We reserve the right to:
        </p>
        <ul>
          <li>Modify or discontinue the Service at any time</li>
          <li>Perform maintenance and updates</li>
          <li>Implement changes to features or functionality</li>
        </ul>
      </section>

      <section id="termination">
        <h2>Termination</h2>
        <p>
          We may terminate or suspend your access to the Service immediately, without notice, for:
        </p>
        <ul>
          <li>Violation of these Terms</li>
          <li>Illegal or fraudulent activity</li>
          <li>Abuse of the Service or other users</li>
          <li>Any other reason we deem appropriate</li>
        </ul>
        <p>
          You may terminate your account at any time by contacting us. Upon termination, your right to
          access the Service will cease immediately.
        </p>
      </section>

      <section id="disclaimers">
        <h2>Disclaimers</h2>
        <p className="tp-caps">
          THE SERVICE IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND, INCLUDING:
        </p>
        <ul>
          <li>Warranties of merchantability or fitness for a particular purpose</li>
          <li>Accuracy, reliability, or completeness of content</li>
          <li>Uninterrupted or error-free operation</li>
          <li>Security or freedom from viruses or harmful components</li>
        </ul>
      </section>

      <section id="liability">
        <h2>Limitation of Liability</h2>
        <p className="tp-caps">
          TO THE MAXIMUM EXTENT PERMITTED BY LAW, TRACE AND ITS AFFILIATES SHALL NOT BE LIABLE FOR ANY
          INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO
          LOSS OF PROFITS, DATA, OR USE, ARISING FROM YOUR USE OF THE SERVICE.
        </p>
      </section>

      <section id="changes">
        <h2>Changes to Terms</h2>
        <p>
          We reserve the right to modify these Terms at any time. We will notify users of significant changes
          by updating the &quot;Last Updated&quot; date and posting the new Terms. Your continued use of the Service
          after changes constitutes acceptance of the modified Terms.
        </p>
      </section>

      <section id="contact" className="tp-aside">
        <h2>Contact Information</h2>
        <p>
          If you have questions about these Terms of Service, please contact us:
        </p>
        <p><strong>Email:</strong>{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
      </section>

      <p className="tp-end">
        By using Trace, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
      </p>
      <p className="tp-related">
        More from Trace: <Link href="/blog">Research</Link><Link href="/compare">Compare</Link>
      </p>
    </LegalPageShell>
  );
}
