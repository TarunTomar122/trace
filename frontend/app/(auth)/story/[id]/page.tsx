import type { Metadata } from 'next';
import { cache, Suspense } from 'react';
import Link from 'next/link';
import FeedApp from '@/components/feed-v2/FeedApp';
import FeedSkeleton from '@/components/feed-v2/FeedSkeleton';
import StatusPage from '@/components/StatusPage';
import { loadFeedViewData, findSharedStory, findStoryInArchive, keepLastGoodPage } from '@/lib/feed-view';

// Cached per story id, built on first visit, so a shared link costs one
// render rather than one per visit. The feed cache in lib/feed-view.ts caps
// rebuilds at every 10 minutes, and only a changed page is saved again.
export const revalidate = 600;

export function generateStaticParams() {
  return [];
}

// Metadata and page share one lookup per render (the archive walk reads up
// to 11 daily docs).
const sharedStory = cache(async (id: string) => {
  const { stories } = await loadFeedViewData();
  return findSharedStory(stories, id) || await findStoryInArchive(id);
});

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const story = await sharedStory(id).catch(() => null);
  if (!story) {
    return { title: 'Story not available | Trace', robots: { index: false, follow: true } };
  }
  const description = story.body ? `${story.body.slice(0, 160)}…` : `Shared from Trace — ${story.source}`;
  return {
    title: `${story.title} | Trace`,
    description,
    openGraph: {
      title: story.title,
      description,
      ...(story.img ? { images: [{ url: story.img }] } : {}),
    },
    twitter: {
      card: story.img ? 'summary_large_image' : 'summary',
      title: story.title,
      description,
    },
  };
}

// Shown with a 200 (the old behaviour) when a shared id is in neither today's
// feed nor the recent archive. No promise about how long links last.
function MissingStory() {
  return (
    <StatusPage
      note="Story not available"
      title="This story isn’t here anymore"
      lede="It has dropped out of the recent feed, or the link is incomplete. Today’s stories are a click away."
      actions={
        <>
          {/* The feed is its own app; like the footer's link, load it as a full page. */}
          <a href="/feed" className="st-btn st-btn-dark">
            Open today&rsquo;s feed
          </a>
          <Link href="/brief" className="st-btn st-btn-line">
            Read Trace Daily
          </Link>
        </>
      }
    />
  );
}

export default async function SharedStoryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const data = await loadFeedViewData();
  keepLastGoodPage(data);
  const { stories, headlines, pulse, promoted, monthlyReach, feedDate, feedError } = data;
  const story = await sharedStory(id);

  if (!story) {
    return <MissingStory />;
  }

  // The shared article renders inside the real feed chrome (same sidebar,
  // tools rail, auth state as /feed) with the story pre-opened.
  return (
    <Suspense fallback={<FeedSkeleton />}>
        <FeedApp
          stories={stories}
          headlines={headlines}
          pulse={pulse}
          promoted={promoted}
          monthlyReach={monthlyReach}
          feedDate={feedDate}
          feedError={feedError}
          initialStory={story}
          initialStoryId={story.id}
        />
    </Suspense>
  );
}
