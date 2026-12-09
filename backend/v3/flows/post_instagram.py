"""Post a Trace carousel to Instagram through Buffer.

  cd backend
  ../.venv/bin/python -m v3.flows.post_instagram --dry-run --out /tmp/ig   # render only, no writes
  ../.venv/bin/python -m v3.flows.post_instagram                           # render, host, share now

trace-instagram.timer runs it at 09:00 and 20:00 Europe/London. Each run
picks 3-4 of today's top stories that were not posted before, ranked by
what our audience watches and clicks (rank_by_pull, v3.lib.story_pull),
renders a cover listing them, then a photo slide and a
story slide (its first paragraphs, as the feed splits them) for each, all in
one theme (a light one in the morning, rotating by day; dark in the evening;
see instagram_slides.theme_for), writes the JPEGs where
Caddy serves them (INSTAGRAM_MEDIA_DIR -> INSTAGRAM_MEDIA_URL), shares the
carousel now through Buffer and waits until Buffer reports it sent. With
TIKTOK_DIGESTS=1 (off by default since 2026-11-15, see below) and a TikTok
channel connected in Buffer, the same slides then go there as a photo post
(best effort, never failing the run; see share_to_tiktok), and a re-run of a
slot already on Instagram only retries TikTok.

trace-tiktok-carousel.timer adds two TikTok-only carousels at 13:00 and 16:30
UK time (`--tiktok-only`, slots t1 and t2), so TikTok gets four a day. They
pick stories the same way and never repeat one already posted; their record's
status follows the TikTok post.

Since 2026-11-15 these digests are OFF for TikTok (the owner: "the tiktok
slides are shit"; 2.8k views and 0 shares a week). TikTok gets one-story
9:16 carousels made with each hand-made reel instead (share_reel_file
--tiktok-slides). TIKTOK_DIGESTS=1 turns the digests back on.

Every post is logged in `instagram_posts/{date}-{slot}`. A slot is posted
again only when nothing can have gone out (see RETRY), so a re-run or retry
does not double-post. Live runs by hand should go through the service
(`systemctl --user start trace-instagram.service`), which holds the lock.
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import sys
import time
import uuid
from datetime import datetime, timedelta, timezone
from difflib import SequenceMatcher
from pathlib import Path
from typing import Any
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo

import requests
from dotenv import load_dotenv

BACKEND_ROOT = Path(__file__).resolve().parents[2]
if str(BACKEND_ROOT) not in sys.path:
    sys.path.insert(0, str(BACKEND_ROOT))
load_dotenv(BACKEND_ROOT.parent / ".env")

from v3.build_trending import _looks_promotional  # noqa: E402
from v3.flows.send_audience_newsletter import _paragraphs  # noqa: E402  (the feed's paragraph split)
from v3.lib.instagram_slides import (  # noqa: E402
    Cover,
    SlideStory,
    drawable,
    fetch_image,
    fits_story_slide,
    render_carousel,
    theme_for,
    without_missing_glyphs,
)
from v3.lib.store import V3Store  # noqa: E402

LONDON = ZoneInfo("Europe/London")
IST = timezone(timedelta(hours=5, minutes=30))
COLLECTION = "instagram_posts"
BUFFER_URL = "https://api.buffer.com"
MEDIA_DIR = Path(os.getenv("INSTAGRAM_MEDIA_DIR", "/var/www/trace-social"))
MEDIA_URL = os.getenv("INSTAGRAM_MEDIA_URL", "https://db.yourtrace.online/social").rstrip("/")
COPY_MODEL = os.getenv("INSTAGRAM_COPY_MODEL", "gpt-4.1-mini")


def _env_int(name: str, default: int, low: int, high: int) -> int:
    try:
        value = int(os.getenv(name, "").strip() or default)
    except ValueError:
        value = default
    return max(low, min(high, value))


MIN_STORIES = _env_int("INSTAGRAM_MIN_STORIES", 3, 1, 4)
# A cover, then two slides per story, and an Instagram carousel holds at most 10.
MAX_STORIES = _env_int("INSTAGRAM_MAX_STORIES", 4, MIN_STORIES, 4)
# Optional lane quotas, one story per entry in order (e.g. "ai,robotics,ai,startups").
# Off by default since 2026-11-05: forcing a Robotics and a Startups story into
# every post filled carousels with stories few people watch. Stories are ranked
# by viewer pull instead (rank_by_pull). Only the first MAX_STORIES entries get a slot.
LANES = [lane.strip() for lane in os.getenv("INSTAGRAM_LANES", "").split(",") if lane.strip()]
# How many usable stories, in feed order, the pull ranking looks at.
PULL_POOL = 15
LANE_LABELS = {"ai": "AI", "robotics": "Robotics", "markets": "Markets", "startups": "Startups", "tech": "Tech",
               "ux-design": "Design"}
# A story that went out is not posted again for this long.
REPEAT_WINDOW_DAYS = 14
KEEP_MEDIA_DAYS = 14
# A slot is tried again only when nothing can have gone out: Buffer turned the
# post down before creating it ("failed") or reports that publishing failed
# ("error"). Every other status (posting, draft, needs_approval, scheduled,
# sending, sent, unknown) counts as posted, as do its stories.
RETRY = {"failed", "error"}
# Buffer statuses still on their way; the next run re-reads them.
IN_FLIGHT = {"posting", "draft", "needs_approval", "scheduled", "sending"}
GENERIC_WORDS = {"launches", "launch", "unveils", "announces", "says", "plans", "with", "from", "after",
                 "over", "into", "about", "their", "will", "amid", "this", "that", "than", "more"}

HASHTAGS = {
    "ai": ["#ai", "#artificialintelligence"],
    "robotics": ["#robotics", "#robots"],
    "markets": ["#markets", "#business"],
    "startups": ["#startups", "#founders"],
    "ux-design": ["#design", "#ux"],
    "tech": ["#tech", "#gadgets"],
}


def _log(message: str) -> None:
    print(f"[{datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S')}] [instagram] {message}", flush=True)


def _clean(text: Any) -> str:
    return re.sub(r"\s+", " ", re.sub(r"\*\*?([^*]+)\*\*?", r"\1", str(text or ""))).strip()


def _url_key(url: str) -> str:
    parts = urlsplit(str(url or "").strip())
    return f"{parts.netloc.lower().removeprefix('www.')}{parts.path.rstrip('/')}" if parts.netloc else ""


def _words(title: str) -> set[str]:
    return {w for w in re.findall(r"[a-z0-9]+", title.lower()) if len(w) >= 4 and w not in GENERIC_WORDS}


def _similar(a: str, b: str) -> bool:
    """Same story: near-identical titles, or most of the same distinctive words.

    "Apple launches iPhone 17 Pro" and "Apple launches iPad Pro M5" stay apart.
    """
    if SequenceMatcher(None, a.lower(), b.lower()).ratio() >= 0.85:
        return True
    wa, wb = _words(a), _words(b)
    shared = wa & wb
    return len(shared) >= 3 and len(shared) / len(wa | wb) >= 0.5


def slot_for(now: datetime) -> tuple[str, str]:
    """(London date, "am"/"pm") for a run at `now`."""
    local = now.astimezone(LONDON)
    return local.strftime("%Y-%m-%d"), "am" if local.hour < 14 else "pm"


TIKTOK_SLOTS = ("t1", "t2")
# The multi-story digests to TikTok, off since 2026-11-15 (see the module docstring).
TIKTOK_DIGESTS = os.getenv("TIKTOK_DIGESTS") == "1"


def tiktok_slot_for(now: datetime) -> tuple[str, str]:
    """(London date, "t1"/"t2") for a TikTok-only run at `now` (13:00 and 16:30)."""
    local = now.astimezone(LONDON)
    return local.strftime("%Y-%m-%d"), "t1" if local.hour < 15 else "t2"


# ---------------------------------------------------------------------------
# Stories
# ---------------------------------------------------------------------------


def load_topics(store: V3Store, now: datetime) -> tuple[list[dict[str, Any]], str]:
    """Today's ranked feed topics (IST, like the pipeline), else yesterday's."""
    today = now.astimezone(IST).date()
    for day in (today, today - timedelta(days=1)):
        key = day.strftime("%Y-%m-%d")
        topics = store.load_global_feed(key).get("trending_topics") or []
        if topics:
            return [t for t in topics if isinstance(t, dict)], key
    return [], ""


def recent_posts(store: V3Store, now: datetime) -> list[dict[str, Any]]:
    """Posts that went out (or may have) lately; failed attempts free their stories."""
    since = (now.astimezone(LONDON) - timedelta(days=REPEAT_WINDOW_DAYS)).strftime("%Y-%m-%d")
    docs = (d.to_dict() or {} for d in store.db.collection(COLLECTION).where("date", ">=", since).stream())
    return [doc for doc in docs if doc.get("status") not in RETRY]


def _image_urls(topic: dict[str, Any]) -> list[str]:
    urls = [str(topic.get("thumbnail") or "")]
    for article in topic.get("articles") or []:
        if isinstance(article, dict):
            urls += [str(article.get("og_image") or ""), str(article.get("thumbnail") or "")]
    seen: list[str] = []
    for url in urls:
        if url.startswith("http") and url not in seen:
            seen.append(url)
    return seen[:4]


def _best_image(topic: dict[str, Any]) -> Any:
    """The first candidate at least 600px on its short side, else the largest."""
    best = None
    for url in _image_urls(topic):
        image = fetch_image(url)
        if image is None:
            continue
        if best is None or image.width * image.height > best.width * best.height:
            best = image
        if min(image.size) >= 600:
            break
    return best


def _source(topic: dict[str, Any]) -> tuple[str, int]:
    """The lead outlet and how many outlets covered the story, for the story slide."""
    articles = [a for a in topic.get("articles") or [] if isinstance(a, dict)]
    name = _clean((articles[0].get("source_name") or articles[0].get("source")) if articles else "")
    try:
        count = int(topic.get("source_count") or len(articles) or 1)
    except (TypeError, ValueError):
        count = 1
    return without_missing_glyphs(name)[:60], max(1, count)


def _kicker(lane: str) -> str:
    return f"Top in {LANE_LABELS.get(lane, lane.replace('-', ' ').title())}"


def _company(topic: dict[str, Any]) -> str:
    editor = topic.get("editor") if isinstance(topic.get("editor"), dict) else {}
    return str(editor.get("company") or "").strip().lower()


def pick_stories(
    topics: list[dict[str, Any]], posted: list[dict[str, Any]], limit: int, lanes: list[str] | None = None,
    rank: Any = None,
) -> list[dict[str, Any]]:
    """The first `limit` usable stories (an image and a summary, not posted
    recently), in feed order or in the order `rank` returns (see
    rank_by_pull). With `lanes` (INSTAGRAM_LANES), one story per entry first:
    the best story in that lane; a lane with nothing new is skipped and the
    best remaining story from any lane fills the gap at the end.

    Like the brief, the "Top in X" kicker shows once per lane, so the second
    AI story in a row has none, and a story filling a gap has none either.
    Stories the slide can't show well are skipped: text the font can't draw,
    or a first paragraph too long for the story slide. At most one story per
    company (the story editor's `company`).
    """
    lanes = LANES if lanes is None else lanes
    posted_ids = {i for p in posted for i in p.get("topic_ids") or []}
    posted_urls = {u for p in posted for u in p.get("url_keys") or []}
    posted_titles = [t for p in posted for t in p.get("titles") or []]

    candidates: list[dict[str, Any]] = []  # feed order
    for topic in topics:
        title = without_missing_glyphs(_clean(topic.get("title")))
        paragraphs = _paragraphs(_clean(topic.get("summary")))[:3]
        if not title or topic.get("jev_send_worthy") == 0 or _looks_promotional(title):
            continue
        if not fits_story_slide(paragraphs) or not drawable(" ".join(paragraphs)):
            continue
        url_keys = {_url_key(a.get("url", "")) for a in topic.get("articles") or [] if isinstance(a, dict)} - {""}
        if topic.get("id") in posted_ids or url_keys & posted_urls or any(_similar(title, old) for old in posted_titles):
            continue
        candidates.append({
            "topic": topic, "title": title, "paragraphs": paragraphs,
            "url_keys": sorted(url_keys), "lane": str(topic.get("interest_id") or "tech"),
        })

    if rank is not None:
        candidates = rank(candidates)
    picked: list[dict[str, Any]] = []
    tried: set[int] = set()

    def take(story: dict[str, Any], lane_pick: bool) -> bool:
        if id(story) in tried:
            return False
        tried.add(id(story))
        if any(_similar(story["title"], p["title"]) for p in picked):
            return False
        # One story per company, so a post isn't three Apple stories in a row.
        company = _company(story["topic"])
        if company and any(_company(p["topic"]) == company for p in picked):
            return False
        image = _best_image(story["topic"])
        if image is None:
            _log(f"skip (no usable image): {story['title']}")
            return False
        picked.append({**story, "image": image, "lane_pick": lane_pick})
        return True

    for lane in lanes[:limit]:
        any(take(story, True) for story in candidates if story["lane"] == lane)
    for story in candidates:
        if len(picked) >= limit:
            break
        take(story, False)

    labelled: set[str] = set()
    for story in picked:
        story["kicker"] = ""
        if story["lane_pick"] and story["lane"] not in labelled:
            story["kicker"] = _kicker(story["lane"])
            labelled.add(story["lane"])
    return picked


def rank_by_pull(candidates: list[dict[str, Any]], store: Any) -> list[dict[str, Any]]:
    """Put the stories our audience is most likely to watch and share first.

    story_pull ranks the first PULL_POOL candidates (feed order is coverage
    order, so all of them are real, well-covered news) against what our recent
    Shorts and email clicks show; the rest keep their place after them. Any
    failure keeps feed order.
    """
    from v3.lib import story_pull

    pool = candidates[:PULL_POOL]
    if len(pool) < 2:
        return candidates
    try:
        found = story_pull.evidence(store)
    except Exception as exc:
        _log(f"no pull evidence, ranking on the audience alone: {exc}")
        found = {}
    order = story_pull.rank([{"title": c["title"], "text": " ".join(c["paragraphs"])} for c in pool], found)
    if not order:
        _log("pull ranking failed, using feed order")
        return candidates
    _log("pull ranking: " + " | ".join(f"{pool[i]['title']} ({why})" for i, why in order[:6]))
    return [pool[i] for i, _ in order] + candidates[PULL_POOL:]


# ---------------------------------------------------------------------------
# Copy
# ---------------------------------------------------------------------------

COPY_PROMPT = """You write Instagram carousel copy for Trace, a free app that reads tech news so readers don't have to.

For each story return:
- headline: 4-8 words that stop the scroll, like a sharp magazine cover line. Lead with the most striking concrete fact in the story (a number, a price, a first, a consequence) rather than just saying something was launched or announced. Sentence case, no clickbait, no question, no emoji, no trailing period, nothing that isn't in the text. Examples of the style: "Men use AI coding twice as much", "Meta's $4B loss won't stop AI pendant", "Spotify's ad-free plan now costs $2 more".

Also return hook: one line of at most 80 characters, the caption's first line and the TikTok title, so it is what people see before they swipe. Lead with the most striking concrete fact of story [0] (it opens the post), not any other story, plain and specific, no emoji. Say it differently from story [0]'s headline, which appears two lines below it. Never a generic intro such as "Top tech updates", "Latest tech news" or "Key tech developments".

Stories:
{stories}"""

COPY_SCHEMA = {
    "type": "object",
    "additionalProperties": False,
    "required": ["hook", "stories"],
    "properties": {
        "hook": {"type": "string"},
        "stories": {
            "type": "array",
            "items": {
                "type": "object",
                "additionalProperties": False,
                "required": ["index", "headline"],
                "properties": {
                    "index": {"type": "integer"},
                    "headline": {"type": "string"},
                },
            },
        },
    },
}


def write_copy(stories: list[dict[str, Any]]) -> str:
    """Fill story["headline"] for the photo slide; return the caption hook.

    Falls back to the feed's own title if the model fails. The story slide's
    text is the feed summary itself, never rewritten.
    """
    for story in stories:
        story["headline"] = story["title"]
    blocks = "\n\n".join(
        f"[{i}] {s['title']}\nSummary: {' '.join(s['paragraphs'])}"
        for i, s in enumerate(stories)
    )
    try:
        from openai import OpenAI

        response = OpenAI().chat.completions.create(
            model=COPY_MODEL,
            temperature=0.6,
            timeout=60,
            messages=[{"role": "user", "content": COPY_PROMPT.format(stories=blocks)}],
            response_format={"type": "json_schema", "json_schema": {"name": "carousel", "strict": True, "schema": COPY_SCHEMA}},
        )
        result = json.loads(response.choices[0].message.content or "{}")
    except Exception as exc:
        _log(f"copy model failed, using feed titles: {exc}")
        return ""
    for row in result.get("stories") or []:
        index = row.get("index")
        if not isinstance(index, int) or not 0 <= index < len(stories):
            continue
        headline = without_missing_glyphs(_clean(row.get("headline"))).rstrip(".")
        if 2 <= len(headline.split()) <= 10 and len(headline) <= 70:
            stories[index]["headline"] = headline
    return _clean(result.get("hook"))[:120]


def caption_for(stories: list[dict[str, Any]], hook: str) -> str:
    # No hook (the copy model failed): open on the list rather than repeat headline 1.
    lines = [hook, ""] if hook else []
    lines += [f"{i}. {s['headline']}" for i, s in enumerate(stories, 1)]
    lines += ["", "Trace reads the internet so you don't have to. Every story in full, free, at yourtrace.online (link in bio).", ""]
    tags = ["#technews"]
    for story in stories:
        for tag in HASHTAGS.get(story["lane"], []):
            if tag not in tags:
                tags.append(tag)
    lines.append(" ".join(tags[:8] + ["#yourtrace"]))
    return "\n".join(lines)


# ---------------------------------------------------------------------------
# Hosting and Buffer
# ---------------------------------------------------------------------------


def host_slides(slides: list[Any], folder: str) -> list[str]:
    """Write the JPEGs under MEDIA_DIR and check each public URL serves it."""
    target = MEDIA_DIR / folder
    target.mkdir(parents=True, exist_ok=True)
    urls = []
    for i, slide in enumerate(slides, 1):
        slide.save(target / f"{i:02d}.jpg", "JPEG", quality=90, optimize=True, progressive=True)
        urls.append(f"{MEDIA_URL}/{folder}/{i:02d}.jpg")
    for url in urls:
        response = requests.get(url, timeout=20)
        if response.status_code != 200 or response.headers.get("content-type", "").split(";")[0] != "image/jpeg":
            raise RuntimeError(f"slide not served: {url} -> {response.status_code} {response.headers.get('content-type')}")
    return urls


def prune_media(now: datetime) -> None:
    if not MEDIA_DIR.is_dir():
        return
    cutoff = now.timestamp() - KEEP_MEDIA_DAYS * 86400
    for folder in MEDIA_DIR.iterdir():
        # reels/ holds every hand-made reel; its videos are pruned file by file after 14 days (trace-reels
        # tools/vps_reel_dedupe.sh) and its covers are kept, so it must never go as one old folder.
        if folder.name == "reels":
            continue
        if folder.is_dir() and folder.stat().st_mtime < cutoff:
            shutil.rmtree(folder, ignore_errors=True)


class BufferRefused(RuntimeError):
    """Buffer turned the request down before creating anything: safe to retry."""


# Buffer's documented refusals (top-level codes and typed mutation errors).
# Anything else, UNEXPECTED or a timeout above all, may have created the post.
REFUSED_CODES = {"UNAUTHORIZED", "FORBIDDEN", "NOT_FOUND", "RATE_LIMIT_EXCEEDED"}
REFUSED_TYPES = {
    "InvalidInputError", "LimitReachedError", "NotFoundError", "UnauthorizedError",
    "PostInvalidInputError", "PostLimitReachedError", "PostChannelNotFoundError", "ChannelRefreshRequired",
}


def buffer(query: str, variables: dict[str, Any] | None = None) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    """(data, errors) from Buffer. Errors can ride along with good data as warnings."""
    key = os.getenv("BUFFER_API_KEY", "").strip()
    if not key:
        raise BufferRefused("BUFFER_API_KEY is not set")
    response = requests.post(
        BUFFER_URL,
        json={"query": query, "variables": variables or {}},
        headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"},
        timeout=60,
    )
    response.raise_for_status()
    body = response.json()
    return body.get("data") or {}, body.get("errors") or []


def _read(query: str, variables: dict[str, Any] | None = None) -> dict[str, Any]:
    data, errors = buffer(query, variables)
    if errors and not any(data.values()):
        raise RuntimeError(f"Buffer: {errors}"[:500])
    return data


def _channel(service: str, env_name: str) -> str | None:
    configured = os.getenv(env_name, "").strip()
    if configured:
        return configured
    for org in _read("{ account { organizations { id } } }")["account"]["organizations"]:
        channels = _read(
            "query($o: OrganizationId!) { channels(input: {organizationId: $o}) { id service isDisconnected isLocked } }",
            {"o": org["id"]},
        )["channels"]
        for channel in channels:
            if channel["service"] == service and not channel["isDisconnected"] and not channel["isLocked"]:
                return channel["id"]
    return None


def instagram_channel() -> str:
    channel_id = _channel("instagram", "BUFFER_INSTAGRAM_CHANNEL_ID")
    if not channel_id:
        raise BufferRefused("no connected Instagram channel in Buffer")
    return channel_id


def tiktok_channel() -> str | None:
    """The TikTok channel, if one is connected (posting there is optional)."""
    return _channel("tiktok", "BUFFER_TIKTOK_CHANNEL_ID")


def create_post(channel_id: str, caption: str, assets: list[dict[str, Any]], metadata: dict[str, Any]) -> str:
    """Share a post now; BufferRefused when nothing was created, RuntimeError when unsure."""
    data, errors = buffer(
        """mutation($input: CreatePostInput!) { createPost(input: $input) {
            __typename
            ... on PostActionSuccess { post { id status } }
            ... on MutationError { message }
        } }""",
        {"input": {
            "channelId": channel_id,
            "text": caption,
            "schedulingType": "automatic",
            "mode": "shareNow",
            "needsApproval": False,
            "assets": assets,
            "metadata": metadata,
        }},
    )
    result = data.get("createPost") or {}
    if (result.get("post") or {}).get("id"):
        return result["post"]["id"]
    kind = result.get("__typename") or ""
    codes = {str((e.get("extensions") or {}).get("code") or "") for e in errors}
    detail = f"{kind or ','.join(sorted(codes)) or 'no detail'}: {result.get('message') or errors or result}"[:500]
    if kind in REFUSED_TYPES or (errors and not kind and codes <= REFUSED_CODES):
        raise BufferRefused(f"Buffer refused the post ({detail})")
    raise RuntimeError(f"Buffer returned no post id ({detail})")


def share_now(channel_id: str, caption: str, image_urls: list[str]) -> str:
    # Several images make a carousel; Buffer's Instagram types are post, story and reel.
    return create_post(channel_id, caption, [{"image": {"url": url}} for url in image_urls],
                       {"instagram": {"type": "post", "shouldShareToFeed": True}})


def post_state(post_id: str) -> dict[str, Any]:
    return _read(
        "query($id: PostId!) { post(input: {id: $id}) { id status externalLink sentAt error { message } } }",
        {"id": post_id},
    ).get("post") or {}


def _state_fields(state: dict[str, Any]) -> dict[str, Any]:
    error = state.get("error") if isinstance(state.get("error"), dict) else {}
    return {
        "status": state.get("status") or "unknown",
        "external_link": state.get("externalLink") or "",
        "sent_at": state.get("sentAt") or "",
        "error": error.get("message") or "",
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }


def wait_until_sent(post_id: str, timeout: int = 600) -> dict[str, Any]:
    """Poll until Buffer reports sent or error (every 20s, then every minute).

    A failed check is logged and retried, never raised: the post exists either way.
    """
    started = time.time()
    state: dict[str, Any] = {}
    while time.time() - started < timeout:
        try:
            state = post_state(post_id) or state
        except Exception as exc:
            _log(f"status check failed, trying again: {exc}")
        if state.get("status") in {"sent", "error"}:
            break
        time.sleep(20 if time.time() - started < 120 else 60)
    return state


def refresh(ref: Any, record: dict[str, Any]) -> dict[str, Any]:
    """Re-read a post that was still on its way when its run ended."""
    post_id = record.get("buffer_post_id")
    if not post_id or record.get("status") not in IN_FLIGHT:
        return record
    try:
        state = post_state(post_id)
    except Exception as exc:
        _log(f"could not re-read Buffer post {post_id}: {exc}")
        return record
    if not state:
        return record
    fields = _state_fields(state)
    ref.set(fields, merge=True)
    return {**record, **fields}


TIKTOK_MAX_HASHTAGS = 5  # Buffer refuses TikTok posts with more
TIKTOK_WAIT = 240  # seconds; the service also waits for Instagram inside its 30 min


def tiktok_caption(caption: str) -> str:
    """The caption with at most five hashtags: the first four and the last (#yourtrace)."""
    lines = caption.split("\n")
    tag_lines = [i for i, line in enumerate(lines) if line.strip() and all(w.startswith("#") for w in line.split())]
    tags = [w for i in tag_lines for w in lines[i].split()]
    if len(tags) <= TIKTOK_MAX_HASHTAGS:
        return caption
    keep = tags[: TIKTOK_MAX_HASHTAGS - 1] + tags[-1:]
    for i in tag_lines:
        lines[i] = " ".join(w for w in lines[i].split() if w in keep and not keep.remove(w))
    return "\n".join(line for i, line in enumerate(lines) if i not in tag_lines or line)


def _tiktok_log(message: str) -> None:
    print(f"[{datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S')}] [tiktok] {message}", flush=True)


def share_to_tiktok(ref: Any, caption: str, assets: list[dict[str, Any]], title: str, ai_generated: bool) -> None:
    """Share the same post to TikTok too, when a TikTok channel is connected.

    Best effort: Instagram is the main channel, so this logs problems and never
    raises. It keeps its own tiktok_* fields on the record. A TikTok post that
    may exist is never made again; one Buffer refused or failed to publish is
    tried again on the next run of the same slot or reel.
    """
    try:
        _share_to_tiktok(ref, caption, assets, title, ai_generated)
    except Exception as exc:
        _tiktok_log(f"skipped after an error (Instagram is unaffected): {exc}")


def _share_to_tiktok(ref: Any, caption: str, assets: list[dict[str, Any]], title: str, ai_generated: bool) -> None:
    fields = _share_extra(ref, "tiktok", tiktok_channel, tiktok_caption(caption), assets,
                          {"tiktok": {"title": title[:90], "isAiGenerated": ai_generated}}, _tiktok_log)
    if not fields:
        return
    muted = tiktok_muted(fields["external_link"])
    if muted is not None:
        ref.set({"tiktok_muted": muted}, merge=True)
        _tiktok_log(f"MUTED by TikTok (sound not available): {fields['external_link']}" if muted
                    else "audio ok (not muted)")


def _share_extra(ref: Any, prefix: str, channel: Any, caption: str, assets: list[dict[str, Any]],
                 metadata: dict[str, Any], log: Any) -> dict[str, Any] | None:
    """Post to a second channel (TikTok, YouTube) once, keeping `{prefix}_*` fields on the record.

    A post that may exist is never made again; one Buffer refused or failed to
    publish is tried again on the next run. Returns the final state fields when
    it posted now, else None.
    """
    record = ref.get().to_dict() or {}
    status = record.get(f"{prefix}_status")
    if record.get(f"{prefix}_post_id") and status not in RETRY:
        # Still on its way when an earlier run stopped waiting: see where it got to.
        state = post_state(record[f"{prefix}_post_id"])
        if state:
            status = _state_fields(state)["status"]
            ref.set({f"{prefix}_{k}": v for k, v in _state_fields(state).items() if k != "updated_at"}, merge=True)
    if status not in RETRY | {None}:
        return None
    channel_id = channel()
    if not channel_id:
        return None
    ref.set({f"{prefix}_status": "posting", f"{prefix}_post_id": None, f"{prefix}_error": ""}, merge=True)
    try:
        post_id = create_post(channel_id, caption, assets, metadata)
    except BufferRefused as exc:
        ref.set({f"{prefix}_status": "failed", f"{prefix}_error": str(exc)[:500]}, merge=True)
        log(f"post refused: {exc}")
        return None
    except Exception as exc:
        ref.set({f"{prefix}_status": "unknown", f"{prefix}_error": str(exc)[:500]}, merge=True)
        log(f"post may or may not exist, not retrying (check Buffer): {exc}")
        return None
    ref.set({f"{prefix}_post_id": post_id, f"{prefix}_status": "shared"}, merge=True)
    log(f"shared to Buffer as {post_id}; waiting")
    fields = _state_fields(wait_until_sent(post_id, timeout=TIKTOK_WAIT))
    ref.set({f"{prefix}_{k}": v for k, v in fields.items() if k != "updated_at"}, merge=True)
    log(f"{fields['status']} {fields['external_link']} {fields['error']}")
    return fields


YOUTUBE_TITLE_MAX = 100  # YouTube's limit
YOUTUBE_SCIENCE_TECH = "28"  # YouTube category id


def youtube_channel() -> str | None:
    """The YouTube channel, if one is connected (reels go there as Shorts)."""
    return _channel("youtube", "BUFFER_YOUTUBE_CHANNEL_ID")


def _youtube_text(text: str) -> str:
    return text.replace("<", "").replace(">", "")  # YouTube rejects angle brackets in titles and descriptions


def youtube_caption(caption: str) -> str:
    """The Instagram caption as a Shorts description: YouTube has no bio link, the URL is right there."""
    return _youtube_text(caption.replace(" (link in bio)", ""))


def youtube_title(title: str) -> str:
    title = " ".join(_youtube_text(title).split())
    if len(title) <= YOUTUBE_TITLE_MAX:
        return title
    return title[: YOUTUBE_TITLE_MAX - 3].rsplit(" ", 1)[0] + "..."


def _youtube_log(message: str) -> None:
    print(f"[{datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M:%S')}] [youtube] {message}", flush=True)


def share_to_youtube(ref: Any, caption: str, assets: list[dict[str, Any]], title: str, ai_generated: bool = True) -> None:
    """Share a reel to YouTube as a Short too, when a YouTube channel is connected.

    Best effort like share_to_tiktok: logs problems, never raises, keeps its own
    youtube_* fields on the record.
    """
    try:
        _share_extra(ref, "youtube", youtube_channel, youtube_caption(caption), assets, {"youtube": {
            "title": youtube_title(title), "categoryId": YOUTUBE_SCIENCE_TECH, "privacy": "public",
            "madeForKids": False, "notifySubscribers": True, "embeddable": True, "license": "youtube",
            "isAiGenerated": ai_generated}}, _youtube_log)
    except Exception as exc:
        _youtube_log(f"skipped after an error (Instagram is unaffected): {exc}")


TIKTOK_VIDEO = re.compile(r"^https://(www\.)?tiktok\.com/@[\w.]+/video/\d+")


def tiktok_muted(link: str, tries: int = 3, wait: int = 30) -> bool | None:
    """Whether TikTok muted a published video ("This sound isn't available").

    Reads the public post page (itemMute in its rehydration data). None when the
    link isn't a TikTok video or the page couldn't be read; never raises.
    """
    if not TIKTOK_VIDEO.match(link or ""):
        return None
    for attempt in range(tries):
        if attempt:
            time.sleep(wait)
        try:
            html = requests.get(link, timeout=20, headers={
                "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
                              "(KHTML, like Gecko) Chrome/130 Safari/537.36"}).text
            found = re.search(r'id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>(.*?)</script>', html, re.S)
            item = json.loads(found.group(1))["__DEFAULT_SCOPE__"]["webapp.video-detail"]["itemInfo"]["itemStruct"]
            return bool(item.get("itemMute"))
        except Exception:
            continue
    _tiktok_log(f"couldn't read {link} to check its sound")
    return None


# ---------------------------------------------------------------------------
# Run
# ---------------------------------------------------------------------------


def run(args: argparse.Namespace) -> int:
    now = datetime.now(timezone.utc)
    tiktok_only = args.tiktok_only or args.slot in TIKTOK_SLOTS
    if tiktok_only and not TIKTOK_DIGESTS:
        _log("TikTok digests are off (TIKTOK_DIGESTS=1 turns them on); TikTok gets the reels' carousels")
        return 0
    date, slot = tiktok_slot_for(now) if tiktok_only else slot_for(now)
    slot = args.slot or slot
    if tiktok_only and slot not in TIKTOK_SLOTS:
        _log(f"--tiktok-only needs slot t1 or t2 (got {slot})")
        return 1
    # --force never touches the slot's own record, so a live post's history stays.
    doc_id = f"{date}-{slot}" + (f"-{now:%H%M%S}" if args.force else "")
    store = V3Store()
    ref = store.db.collection(COLLECTION).document(doc_id)

    existing = ref.get().to_dict() if not (args.dry_run or args.force) else None
    if existing:
        existing = refresh(ref, existing)
        if tiktok_only and existing.get("status") not in RETRY:
            _log(f"{doc_id} already {existing.get('status')} {existing.get('external_link') or ''}; nothing to do")
            return _tiktok_only_share(ref, existing["caption"], existing.get("image_urls") or [],
                                      existing.get("tiktok_title") or "") if existing.get("caption") else 0
        if existing.get("status") not in RETRY:
            _log(f"{doc_id} already {existing.get('status')} {existing.get('external_link') or ''}; nothing to do")
            if TIKTOK_DIGESTS and existing.get("image_urls") and existing.get("caption"):
                # TikTok may have failed or been connected later: it gets the same slides.
                share_to_tiktok(ref, existing["caption"], [{"image": {"url": u}} for u in existing["image_urls"]],
                                existing.get("tiktok_title") or (existing.get("headlines") or [""])[0], ai_generated=False)
            return 0

    topics, feed_date = load_topics(store, now)
    stories = pick_stories(topics, recent_posts(store, now), MAX_STORIES,
                           rank=lambda candidates: rank_by_pull(candidates, store))
    _log(f"feed {feed_date}: {len(topics)} topics, picked {len(stories)}: " + " | ".join(s["title"] for s in stories))
    if len(stories) < MIN_STORIES:
        _log(f"only {len(stories)} usable stories (need {MIN_STORIES}); not posting")
        return 1

    hook = write_copy(stories)
    caption = caption_for(stories, hook)
    # One theme per post: a light one in the morning (rotating by day), dark at night.
    theme = theme_for(date, slot)
    cover = Cover(
        date_label=datetime.strptime(date, "%Y-%m-%d").strftime("%A, %B %-d"),
        when={"am": "morning", "pm": "evening"}.get(slot, "afternoon"),
        headlines=[s["headline"] for s in stories],
    )
    slides = render_carousel(
        [SlideStory(s["headline"], s["paragraphs"], s["image"], s["kicker"], *_source(s["topic"])) for s in stories],
        theme,
        cover,
    )
    record = {
        "date": date,
        "slot": slot,
        "feed_date": feed_date,
        "palette": theme.name,
        "topic_ids": [str(s["topic"].get("id") or "") for s in stories],
        "titles": [s["title"] for s in stories],
        "headlines": [s["headline"] for s in stories],
        "lanes": [s["lane"] for s in stories],
        "url_keys": sorted({k for s in stories for k in s["url_keys"]}),
        "caption": caption,
        "tiktok_title": hook or stories[0]["headline"],
        "updated_at": now.isoformat(),
    }

    if args.dry_run:
        out = Path(args.out)
        out.mkdir(parents=True, exist_ok=True)
        for i, slide in enumerate(slides, 1):
            slide.save(out / f"{i:02d}.jpg", "JPEG", quality=90)
        (out / "caption.txt").write_text(caption)
        _log(f"dry run: {len(slides)} slides ({theme.name}) and caption.txt in {out}")
        print(json.dumps({k: v for k, v in record.items() if k != "caption"}, indent=1))
        return 0

    prune_media(now)
    image_urls = host_slides(slides, f"{doc_id}-{uuid.uuid4().hex[:8]}")
    if tiktok_only:
        ref.set({**record, "channel": "tiktok", "status": "posting", "image_urls": image_urls,
                 "created_at": now.isoformat(), "external_link": "", "error": ""}, merge=True)
        return _tiktok_only_share(ref, caption, image_urls, record["tiktok_title"])
    channel_id = instagram_channel()
    # Clear what an earlier, refused attempt left, so a later refresh can't read its old post.
    ref.set({**record, "status": "posting", "image_urls": image_urls, "created_at": now.isoformat(),
             "buffer_post_id": None, "external_link": "", "error": ""}, merge=True)
    try:
        post_id = share_now(channel_id, caption, image_urls)
    except BufferRefused as exc:
        # Nothing was created, so the service's retry may post this slot.
        ref.set({"status": "failed", "error": str(exc)[:500]}, merge=True)
        _log(f"post refused: {exc}")
        return 1
    except Exception as exc:
        # The post may exist; trying again could post it twice.
        ref.set({"status": "unknown", "error": str(exc)[:500]}, merge=True)
        _log(f"post may or may not exist, not retrying (check Buffer): {exc}")
        return 0
    ref.set({"buffer_post_id": post_id}, merge=True)
    _log(f"shared to Buffer as {post_id}; waiting for Instagram")

    fields = _state_fields(wait_until_sent(post_id))
    ref.set(fields, merge=True)
    _log(f"{doc_id}: {fields['status']} {fields['external_link']} {fields['error']}")
    if TIKTOK_DIGESTS:
        share_to_tiktok(ref, caption, [{"image": {"url": url}} for url in image_urls], record["tiktok_title"], ai_generated=False)
    # Only a publish error is worth the service's retry; anything else is live or on its way.
    return 1 if fields["status"] == "error" else 0


def _tiktok_only_share(ref: Any, caption: str, image_urls: list[str], title: str) -> int:
    """Post (or re-check) a TikTok-only carousel; its status follows the TikTok post.

    1 (so the service retries) only when nothing went out.
    """
    share_to_tiktok(ref, caption, [{"image": {"url": u}} for u in image_urls], title, ai_generated=False)
    record = ref.get().to_dict() or {}
    status = record.get("tiktok_status") or "failed"
    ref.set({"status": status, "external_link": record.get("tiktok_external_link") or "",
             "error": record.get("tiktok_error") or ""}, merge=True)
    _log(f"{getattr(ref, 'id', '')}: TikTok only, {status} {record.get('tiktok_external_link') or ''}")
    return 1 if status in RETRY else 0


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--dry-run", action="store_true", help="render slides and caption locally; no hosting, posting or writes")
    parser.add_argument("--out", default="/tmp/trace-instagram", help="where --dry-run writes the slides")
    parser.add_argument("--slot", choices=["am", "pm", *TIKTOK_SLOTS], help="override the slot worked out from London time")
    parser.add_argument("--tiktok-only", action="store_true", help="a TikTok-only carousel (slot t1 or t2 from London time)")
    parser.add_argument("--force", action="store_true", help="post again even if this slot posted (logged separately)")
    sys.exit(run(parser.parse_args()))


if __name__ == "__main__":
    main()
