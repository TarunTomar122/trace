import type { Metadata } from 'next';
import Link from 'next/link';
import PublicHeader from '@/components/PublicHeader';
import Footer from '@/components/Footer';
import { AuthProvider } from '@/contexts/AuthContext';
import NewsletterBuilder from './NewsletterBuilder';
import { BRIEF_PAPER_CSS } from '../brief-paper-css';
import { HOME_FONT_VARS } from '@/lib/home-fonts';
import { DEFAULT_OPEN_GRAPH, DEFAULT_TWITTER_IMAGE, metadataTitle, SITE_BASE_URL } from '@/lib/seo';

const TITLE = 'Build your Trace Daily';
const DESCRIPTION =
  'Choose your topics, how many stories, and how you read them. See exactly what tomorrow morning’s email will look like before you save it.';

export const metadata: Metadata = {
  title: metadataTitle(TITLE),
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_BASE_URL}/brief/customize` },
  openGraph: { ...DEFAULT_OPEN_GRAPH, title: TITLE, description: DESCRIPTION, url: `${SITE_BASE_URL}/brief/customize` },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [DEFAULT_TWITTER_IMAGE] },
};

export default function CustomizeBriefPage() {
  return (
    <div className={`bp ${HOME_FONT_VARS} min-h-screen`}>
      <style>{BRIEF_PAPER_CSS}</style>
      {/* "Subscribe" goes to the form on /brief (the header's default). */}
      <PublicHeader />
      <main className="bp-wrap">
        <section className="cz-head">
          <p className="bp-label"><Link href="/brief">Trace Daily</Link></p>
          <h1>Make it <em>yours.</em></h1>
          <p>Pick your topics, how many stories you get and how you read them. The preview is today&rsquo;s real email.</p>
        </section>
        <div className="cz">
          {/* /brief lives outside the (auth) group, so it brings its own provider. */}
          <AuthProvider>
            <NewsletterBuilder />
          </AuthProvider>
        </div>
      </main>
      <Footer variant="landing" />
    </div>
  );
}
