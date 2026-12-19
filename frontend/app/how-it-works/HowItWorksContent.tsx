import Link from "next/link";
import LandingHeroSignup from "@/components/feed-v2/LandingHeroSignup";
import LandingDeliveryTime from "@/components/feed-v2/LandingDeliveryTime";
import { EXAMPLE_STORY } from "@/lib/example-story";
import { CHROME_EXTENSION_URL } from "@/lib/retention";

const FEED_HREF = "/feed?utm_source=site&utm_medium=how_it_works";
const CHROME_HREF = `${CHROME_EXTENSION_URL}?utm_source=yourtrace&utm_medium=how_it_works`;
const ANDROID_HREF =
  "/api/affiliate/outbound?target=android_app&next=https%3A%2F%2Fplay.google.com%2Fstore%2Fapps%2Fdetails%3Fid%3Donline.yourtrace.app";

/** Steps 1-3, told through the example story beside them. */
const MAKING = [
  {
    title: "We read everything first",
    body: "Before you wake up, Trace checks more than 100 sources: tech publications, company announcements, research labs, Hacker News, Reddit, Product Hunt and GitHub.",
  },
  {
    title: "Same event, one story",
    body: "When several outlets report the same thing, their reports become one story. On 16 December, five sites covered Apple’s Texas-built Mac minis. You saw it once.",
  },
  {
    title: "A few plain lines, with proof",
    body: "Each story gets a short summary of what happened, with every original report linked underneath, so you can check anything in one tap.",
  },
];

const FAQS = [
  {
    q: "Where do the stories come from?",
    a: "More than 100 news sites, communities and platforms, including TechCrunch, Hacker News, Reddit, Product Hunt and GitHub. Every story links its sources so you can check anything in one tap.",
  },
  {
    q: "How is this different from an RSS reader?",
    a: "An RSS reader shows you everything, including the same launch five times. Trace groups identical stories into one, writes a short summary and ranks the day, so the top of the page is what matters. You read one page, not fifty feeds.",
  },
  {
    q: "What do I get?",
    a: "Everything: every ranked story with its full summary, Pulse discussions and tools, the archive, bookmarks that sync, your personalised ranking and read-only agent access. Free for everyone.",
  },
  {
    q: "How does personalisation work?",
    a: "Pick your interests in your profile and Popular is ordered around them. They only change the order, nothing else: the same ranking, weighted to your topics.",
  },
  {
    q: "Is there an app or email version?",
    a: "Trace is web-first at yourtrace.online/feed, with a Chrome extension that puts the ranked feed in every new tab and an Android app. The free daily email arrives every morning, and you can pick its topics, length (5, 10 or 15 stories) and format at yourtrace.online/brief/customize.",
  },
];

export default function HowItWorksContent() {
  return (
    <>
      <section className="wash" aria-labelledby="example-title">
        <div className="wrap block hw-example">
          <div className="hw-steps-col">
            <span className="label">One real story, start to finish</span>
            <h2 id="example-title">Five reports. <em>One</em> story.</h2>
            <ol className="hw-steps">
              {MAKING.map((step, index) => (
                <li key={step.title}>
                  <span className="hw-num" aria-hidden="true">{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p className="body">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <figure className="hw-sample" aria-label="The example story as it appeared in Trace">
            <div className="stack">
              <article className="paper">
                <span className="tag">{EXAMPLE_STORY.date} · {EXAMPLE_STORY.sources.length} sources</span>
                <h3>{EXAMPLE_STORY.title}</h3>
                <p className="body">{EXAMPLE_STORY.summary}</p>
                <p className="hw-src-head">Read the original reports</p>
                <ul className="hw-sources">
                  {EXAMPLE_STORY.sources.map((source) => (
                    <li key={source.url}>
                      <a href={source.url} target="_blank" rel="noopener noreferrer">
                        <b>{source.name}</b>
                        <span>{source.title}</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </figure>
        </div>
      </section>

      <section className="wrap block hw-rank" aria-labelledby="rank-title">
        <div className="hw-rank-copy">
          <span className="label">Then the day gets ranked</span>
          <h2 id="rank-title">What matters goes <em>first.</em></h2>
          <p className="lede">
            Stories are ordered by how widely they’re covered and how much they matter, not by how clickable the headline is.
            Popular discussions and trending GitHub projects get their own place in Pulse, ranked by engagement.
          </p>
        </div>

        <div className="hw-ways">
          <h3 id="ways-title" className="hw-ways-title">Then it’s waiting wherever you read</h3>
          <ul>
            <li>
              <h4>Your inbox</h4>
              <p>Trace Daily, every day at <LandingDeliveryTime />. Choose 5, 10 or 15 stories and your topics.</p>
              <Link href="/brief/customize" className="tlink">Customize your brief</Link>
            </li>
            <li>
              <h4>The feed</h4>
              <p>Switch between Popular and Recent, follow topics and save stories for later.</p>
              <Link href={FEED_HREF} className="tlink">Open the feed</Link>
            </li>
            <li>
              <h4>A new tab</h4>
              <p>The day’s headlines every time you open a new Chrome tab.</p>
              <a href={CHROME_HREF} target="_blank" rel="noopener noreferrer" className="tlink">
                Add to Chrome<span className="sr-only"> (Chrome Web Store, opens in a new tab)</span>
              </a>
            </li>
            <li>
              <h4>Your phone</h4>
              <p>The same feed and archive in the Android app.</p>
              <a href={ANDROID_HREF} className="tlink">Get it on Google Play</a>
            </li>
            <li>
              <h4>Your AI agent</h4>
              <p>Claude, ChatGPT, Cursor or Codex can read Trace through a read-only connection.</p>
              <Link href="/agents" className="tlink">Connect your agent</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="wash" aria-labelledby="faq-title">
        <div className="wrap block faq">
          <div className="faq-side">
            <h2 id="faq-title">Questions?</h2>
            <p className="body">
              Something else? <Link href="/contact" className="prose-link">Ask Tarat</Link>.
            </p>
          </div>
          <div>
            {FAQS.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap block join" id="join" aria-labelledby="join-title">
        <div>
          <h2 id="join-title">See it in your inbox <em>tomorrow.</em></h2>
          <p className="body">The top tech and AI stories, grouped and summed up, in one five-minute email.</p>
        </div>
        <div>
          <LandingHeroSignup
            placement="box"
            source="how_it_works"
            submitLabel="Get the daily brief"
            placeholder="Your email address"
            showFinePrint={false}
          />
          <small className="fine">
            Free every day at <LandingDeliveryTime />. Unsubscribe anytime.{" "}
            <Link href="/terms">Terms</Link> and <Link href="/privacy-policy">privacy</Link>.
          </small>
        </div>
      </section>
    </>
  );
}
