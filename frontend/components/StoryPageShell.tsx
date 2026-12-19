"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import FeedFooter from "@/components/FeedFooter";
import StoryWireFooter from "@/components/StoryWireFooter";
import { displaySerif } from "@/lib/home-fonts";
import { STORY_PAGE_CSS } from "@/lib/story-page-css";

export function getStoryBackLabel(returnHref: string): string {
  if (returnHref.startsWith("/feed")) return "Back to feed";
  return "Back";
}

export default function StoryPageShell({
  backHref,
  backLabel,
  shareButton,
  children,
  ctaHref = "/feed",
  ctaLabel = "Open feed",
  mode = "public",
  showBack = true,
  variant = "default",
  contentLayout,
}: {
  backHref: string;
  backLabel?: string;
  shareButton?: React.ReactNode;
  children: React.ReactNode;
  ctaHref?: string;
  ctaLabel?: string;
  mode?: "public" | "app";
  showBack?: boolean;
  variant?: "default" | "share";
  contentLayout?: (content: React.ReactNode) => React.ReactNode;
}) {
  const label = backLabel ?? getStoryBackLabel(backHref);
  const isApp = mode === "app";
  const isShare = variant === "share";
  const { user } = useAuth();

  if (isApp) {
    return (
      <div className={`story-page story-page--app tr-story ${displaySerif.variable} min-h-screen bg-white`}>
        <style>{STORY_PAGE_CSS}</style>
        <header className="sticky top-0 z-40 bg-white px-4 pt-3 pb-3 sm:px-6">
          <div className="edition-feed-nav edition-feed-nav--story mx-auto max-w-6xl">
            <a href={backHref} className="story-page-header-back">
              <ArrowLeft size={16} aria-hidden />
              <span>{label}</span>
            </a>
            <a
              href="/feed"
              className="story-page-header-logo flex items-center gap-2.5 no-underline"
              style={{ color: "inherit" }}
            >
              <Image src="/trace.webp" width={20} height={20} alt="" className="h-5 w-auto" />
              <span className="text-[13px] font-bold tracking-[0.12em] text-[#111827]">TRACE</span>
            </a>
            <div className="story-page-header-end">
              {shareButton}
              {user?.photoURL ? (
                <Link href="/feed?tab=profile" prefetch={false}>
                  <Image unoptimized src={user.photoURL} width={32} height={32} alt="Profile" className="h-8 w-8 rounded-full ring-2 ring-white" />
                </Link>
              ) : (
                <Link
                  href="/feed?tab=profile"
                  prefetch={false}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2563eb] text-white shadow-[0_4px_14px_rgba(37,99,235,0.25)]"
                >
                  <span className="text-sm font-semibold">{user?.email?.[0]?.toUpperCase() || "U"}</span>
                </Link>
              )}
            </div>
          </div>
        </header>

        <main className="story-page-main mx-auto max-w-6xl px-4 pb-0 pt-4 sm:px-6 sm:pt-5">
          {contentLayout
            ? contentLayout(children)
            : (
              <>
                <div className="story-page-content">{children}</div>
                <StoryWireFooter />
              </>
            )}
        </main>
      </div>
    );
  }

  return (
    <div className={`story-page tr-story ${displaySerif.variable}${isShare ? " story-page--share" : ""}`}>
      <style>{STORY_PAGE_CSS}</style>
      <header className="story-page-header">
        <div className="story-page-nav">
          <Link href="/" className="story-page-logo" aria-label="Trace home">
            <span aria-hidden="true">Trace</span>
            <Image src="/trace.webp" width={26} height={26} alt="" />
          </Link>
          <Link href={ctaHref} className="story-page-cta">
            {ctaLabel}
          </Link>
        </div>
      </header>

      <main className="story-page-main">
        {(showBack || shareButton) && (
          <div className={`story-page-toolbar${showBack ? "" : " story-page-toolbar--end"}`}>
            {showBack && (
              <Link href={backHref} className="story-page-back">
                <ArrowLeft size={16} />
                {label}
              </Link>
            )}
            {shareButton}
          </div>
        )}
        {contentLayout
          ? contentLayout(children)
          : <div className="story-page-content">{children}</div>}
      </main>
      {isShare && <FeedFooter stocksBrewMedium="shared_article_footer" />}
    </div>
  );
}
