# Trace Android redesign

Start with the [interactive prototype](trace-android-test.html). Download the raw HTML and open it in Chrome, or open the file from a checkout. It runs offline with a snapshot of Trace’s public web feed from 16 December 2026. No account, server or API keys are needed. The Android app lives in [`trace/`](../trace/).

<p>
  <img src="reference/editorial.png" width="32%" alt="Editorial Home with a featured carousel and a list of stories" />
  <img src="reference/immersive.png" width="32%" alt="Immersive Home showing the same story in a vertical deck" />
  <img src="reference/profile.png" width="32%" alt="Profile with Reading style set to Editorial" />
</p>

**Try it in two minutes.** Choose **Explore as a guest**, save a story, then open **Profile → Reading style → Immersive**. Return Home and swipe up. Check Saved, then go to **Explore → Design** and scroll to **Older stories**. Reload and try the demo sign-in for onboarding, notification settings and Trace Daily. Reloading clears the demo state.

Desktop opens both styles side by side. For the phone experience, use a mobile viewport such as 390 × 844. Test shortcuts live under **Profile → Prototype controls** on mobile. The comparison toolbar, simulated status bar and test controls belong only to the prototype.

## Give this to your coding agent

> Work in TarunTomar122/trace. From a clean checkout, run `git fetch origin design/android-handoff` and `git switch -c android/reading-styles FETCH_HEAD`. Read design/README.md, CONTRIBUTING.md and any local AGENTS.md. Open design/trace-android-test.html locally in a browser and inspect both reading styles. Implement the redesign in the existing Expo app under trace/ using native components. Start with a reviewable first change covering Home, the Profile reading-style switch, opening a story and saving it. Both styles must use the same real story data and bookmarks. Keep existing sign-in working. Treat guest reading as a new flow and verify what data is available without signing in. Keep Firebase dependencies outside new screen components and identify any missing API contracts before changing authentication or storage. Follow the remaining screen and edge-case checklist below. Test on Android and report what ran, any gaps, and screenshots of both modes. Leave releases and production data alone.

If you need a fresh checkout, use `git clone --branch design/android-handoff https://github.com/TarunTomar122/trace.git` and open `trace/design/trace-android-test.html`. If your local `origin` points to a fork, fetch the handoff from the upstream repository instead.

For further design iteration, edit the HTML and rerun the browser checks below. For Android implementation, use the HTML as a visual and interaction reference. Avoid shipping it as a WebView or bundling the frozen stories into the app.

## What to build

| Area | Expected behaviour | Starting points in `trace/` |
| --- | --- | --- |
| [Welcome](reference/welcome.png) and setup | Guest entry or Google sign-in. Let readers choose topics, optionally add role, experience and up to two goals, then choose email and push. Support Skip and Back. | `app/(auth)/`, `app/onboarding.tsx`, `app/preferences/`, `contexts/AuthContext.tsx` |
| Home and navigation | Four destinations in order — Home, Explore, Saved, Profile. Default to Editorial. Give content the full usable area, respecting Android system insets. | `app/(tabs)/_layout.tsx` currently hides the stock tab bar. Check `app/(tabs)/index.tsx` and `app/profile.tsx` together. |
| [Editorial](reference/editorial.png) | Warm background and serif headlines. Scroll topic chips horizontally. Swipe across featured cards, then scroll the list. **See all** carries the chosen topic into Explore. | `app/(tabs)/index.tsx`, `components/FeedCard.tsx` |
| [Immersive](reference/immersive.png) | Dark, one story per vertical swipe. Keep **Read story** and Save reachable. No up-arrow button or persistent mode switch. Wide images should remain legible. A missing image gets a text layout. | `components/DeckStoryCard.tsx`, `app/(tabs)/index.tsx` |
| [Explore](reference/explore.png) | Search titles and sources across the eligible stories. Keep headlines readable. Pair image cards where possible, use full-width rows for missing images and odd leftovers, and support list mode. Omit Top articles. | `app/(tabs)/explore.tsx`, `app/topic.tsx` |
| [Reader](reference/reader.png) and Saved | Open the full text, inspect source links, share or advance. Back restores the reading position. Save and unsave by stable story ID across layouts. Handle empty Saved and empty search. | `app/article.tsx`, `app/topic.tsx`, `lib/article-share.ts`, `app/(tabs)/bookmarks.tsx`, `lib/bookmarks.ts` |
| [Profile](reference/profile.png) | Both guests and members can change reading style. Include history, preferences and help. For members, cover name, delivery, account actions and Trace Daily preview with topic, length and format settings. | `app/profile.tsx`, `app/preferences/`, `app/brief.tsx`, `app/contact.tsx`, `lib/notifications.ts` |

The demo simulates identity, membership, feedback, account changes, notification permission and email delivery. It keeps state in memory. Publisher and legal links open real websites. Derive real account capabilities from the app and server. The demo’s Pro badge and example profile are illustrative.

## Content rules

- **Use only data available in Trace web.** Start with [FeedStory](../frontend/components/feed-v2/FeedApp.tsx) and [mapTrendingToStories](../frontend/lib/feed-view.ts). Cards use `title`, `body`, `source`, `cat` and optional `img`. Readers prefer `detail` and fall back to `body`. Build the sources sheet from `coverage`. Preserve attribution. The embedded thumbnails, array positions, example order and `archive` flag are fixture details.
- **Count per topic before search.** For AI, Markets, Tech, Design, Startups and Robotics, keep today’s unique stories. If there are fewer than eight, append up to **eight additional** unique older stories in newest-first order. Seven today plus eight older gives fifteen. Eight today gives eight. With zero today, show available older stories. Display one thin **Older stories** divider only when older results exist. Avoid repeated stories across dates and pages.
- **Keep the date boundaries distinct.** The prototype uses the edition day in Asia/Kolkata and shows matching dates on cards and in the reader. Trace Daily is [scheduled for 08:30 Europe/London](../docs/vps-pipeline.md). Convert the next send to the device’s local time and show its zone, accounting for daylight saving.
- **Keep All separate from individual topics.** Home’s All feed can already include carry-over. Explore’s All search also includes eligible older topic results. In this snapshot, Design has three current stories plus eight older ones. AI has nineteen current stories and no divider. See `topicStories`, `pool`, `results` and `storyPage` in the HTML.

## Data integration and Firebase

Moving away from Firebase is an intended direction. The replacement identity and storage contracts are still open. Keep the UI work separable from that migration.

1. The current [Android Home](../trace/app/%28tabs%29/index.tsx) calls `getV3UserFeed` in [lib/firestore.ts](../trace/lib/firestore.ts), which reads user and global documents directly. [AuthContext](../trace/contexts/AuthContext.tsx) also uses Firebase. [Bookmarks](../trace/lib/bookmarks.ts) currently use AsyncStorage. Preserve existing saves.
2. The [mobile feed endpoint](../frontend/app/api/mobile/feed/route.ts) requires a Firebase ID token and caps lookback at two days. It returns feed data that still needs mapping. It cannot by itself guarantee eight older stories for every topic. Check the [older stories route](../frontend/app/api/feed/older/route.ts) for `before` and `nextBefore` pagination. It returns mixed topics, so filter and deduplicate across pages. Stop on exhaustion or a repeated cursor.
3. Confirm guest reads, session refresh, user IDs, preferences, bookmarks, push registration and account deletion before removing the existing integration. The web [storage selector](../frontend/lib/firebase-admin.ts) can use a local backend while authentication still uses Firebase. Record missing contracts and plan migration and rollback separately.

## Verify the handoff

The HTML is self-contained. The optional browser checks need Node.js, npm and Chromium. Run from the repo root.

```sh
cd design
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium --only-shell
node check-android.cjs
```

[The check](check-android.cjs) exercises both layouts, guest and demo paths, the archive threshold, bookmarks, reader, controls and offline rendering at seven sizes. Add `--screenshots` to regenerate the six 390 × 844 references after intentional visual changes. The snapshot is a single HTML file. Search by function name and skip the long embedded font and `#data` lines when reviewing it.

For the native app, follow [the app setup](../trace/README.md) and [repository guidance](../CONTRIBUTING.md). Run `npm run lint` and `npx tsc --noEmit` from `trace/` after installing its dependencies. Use an Android development build for the checks below. Browser results alone cover only the prototype.

- Test small and tall phones, rotation, the software keyboard, large system text, TalkBack, Android Back and gesture navigation. Ensure the dock never blocks the last item.
- Try the shortest and longest titles, a long article, multiple sources, wide or broken images, no images and a missing summary. Check that the title and actions stay reachable.
- Check 0, 1, 7 and 8 stories today, a short archive, duplicate coverage, no matches, slow or failed loads and offline recovery. Check winter and summer delivery times in different device zones.
- Switch styles as guest and member. Verify the same saved story opens in both. Check sign-out, app restart and that one account cannot see another’s data.
