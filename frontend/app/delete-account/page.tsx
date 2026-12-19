import { CONTACT_EMAIL } from '@/lib/site-links';
import type { Metadata } from 'next';
import LegalPageShell from '@/components/LegalPageShell';
import { DEFAULT_OPEN_GRAPH } from '@/lib/seo';
import { NOINDEX_ROBOTS } from '@/lib/indexing';

const SUPPORT_EMAIL = CONTACT_EMAIL;

export const metadata: Metadata = {
  title: 'Delete Account — Trace',
  description:
    'Request account and data deletion for Trace. Learn what data is deleted, what may be retained temporarily, and how long deletion takes.',
  alternates: {
    canonical: 'https://www.yourtrace.online/delete-account',
  },
  // A support page for the app stores, not something to find in search.
  robots: NOINDEX_ROBOTS,
  openGraph: {
    ...DEFAULT_OPEN_GRAPH,
    title: 'Delete Account — Trace',
    description:
      'Request account and data deletion for Trace. Learn what data is deleted, what may be retained temporarily, and how long deletion takes.',
    url: 'https://www.yourtrace.online/delete-account',
    type: 'website',
  },
};

export default function DeleteAccountPage() {
  return (
    <LegalPageShell
      activeTab="delete-account"
      title="Delete Your Account"
      subtitle="Remove your Trace account and associated data."
      showDeleteTab
    >
      <section>
        <h2>Request deletion by email</h2>
        <p>
          Send your request from the email connected to your Trace account to:
        </p>
        <p>
          <a href={`mailto:${SUPPORT_EMAIL}?subject=Trace%20Account%20Deletion%20Request`}>
            {SUPPORT_EMAIL}
          </a>
        </p>
      </section>

      <section>
        <h2>Delete in the Android app</h2>
        <ol>
          <li>Open Trace.</li>
          <li>Go to <strong>Profile</strong>.</li>
          <li>Tap <strong>Delete Account</strong>.</li>
          <li>Confirm the deletion request.</li>
        </ol>
      </section>

      <section>
        <h2>What Gets Deleted</h2>
        <ul>
          <li>Profile and onboarding preferences</li>
          <li>Bookmarks and in-app personalization data</li>
          <li>Associated account records needed to operate Trace</li>
        </ul>
        <p>
          Deletion is permanent. Export or copy anything you want to keep before submitting
          the request. After processing, you will need to create a new account and repeat
          onboarding if you decide to use Trace again. Signing out or uninstalling the app
          does not delete the account.
        </p>
      </section>

      <section>
        <h2>What May Be Retained Temporarily</h2>
        <ul>
          <li>Limited billing or transaction records required for legal/compliance purposes</li>
          <li>Operational logs retained briefly for abuse prevention and debugging</li>
        </ul>
      </section>

      <section className="tp-aside">
        <h2>Deletion Timeline</h2>
        <p>
          Most deletion requests are processed within 7 days. Certain records that must be retained by law may be
          kept for the minimum required period.
        </p>
      </section>
    </LegalPageShell>
  );
}
