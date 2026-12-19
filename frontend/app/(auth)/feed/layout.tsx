import { Metadata } from "next";
import { OG_IMAGE_URL, DEFAULT_TWITTER_IMAGE } from '@/lib/seo';

export const metadata: Metadata = {
  title: "Today's tech & AI news | Trace",
  description: "Today's biggest stories in tech and AI, ranked and explained in five minutes.",
  openGraph: {
    title: "Today's tech & AI news | Trace",
    description: "Today's biggest stories in tech and AI, ranked and explained in five minutes.",
    url: "https://www.yourtrace.online/feed",
    images: [{
      url: OG_IMAGE_URL,
      width: 1200,
      height: 630,
      alt: "Today's tech & AI news | Trace",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Today's tech & AI news | Trace",
    description: "Today's biggest stories in tech and AI, ranked and explained in five minutes.",
    images: [DEFAULT_TWITTER_IMAGE],
  },
};

export default function FeedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
