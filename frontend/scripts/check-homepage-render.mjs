// Checks the prerendered homepage HTML after `npm run build`.
//
// Usage: node scripts/check-homepage-render.mjs [path-to-html]
// Defaults to .next/server/app/index.html. Passing a path lets the same checks
// run against a saved copy of the live page.
//
// The page shows today's brief and a sponsor line, which change every day, so
// these checks assert metadata, structure and the FAQ/JSON-LD agreement, never
// story titles, dates or sponsor copy.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const SITE = 'https://www.yourtrace.online';
const TITLE = 'Trace: free daily tech and AI news digest';
const CHROME_STORE_ID = 'cblkklekbejbbpcaihfogdmaoofmikbk';

const source = process.argv[2]
  ? resolve(process.argv[2])
  : new URL('../.next/server/app/index.html', import.meta.url);
const html = await readFile(source, 'utf8');

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, name) => {
    if (name[0] === '#') {
      const code = name[1] === 'x' || name[1] === 'X'
        ? Number.parseInt(name.slice(2), 16)
        : Number.parseInt(name.slice(1), 10);
      return String.fromCodePoint(code);
    }
    return ENTITIES[name.toLowerCase()] ?? match;
  });
}

/** Visible text of an HTML fragment: no tags, entities decoded, spaces collapsed. */
function textOf(fragment) {
  return decodeEntities(fragment.replace(/<!--[\s\S]*?-->/g, '').replace(/<[^>]+>/g, ' '))
    .replace(/[\s ]+/g, ' ')
    .trim();
}

function metaContent(attr, name) {
  const tag = html.match(new RegExp(`<meta\\s[^>]*${attr}="${escapeRegExp(name)}"[^>]*>`));
  if (!tag) return null;
  const content = tag[0].match(/content="([^"]*)"/);
  return content ? decodeEntities(content[1]) : null;
}

// ---- Metadata -------------------------------------------------------------

const titles = [...html.matchAll(/<title>([^<]*)<\/title>/g)].map((match) => decodeEntities(match[1]));
assert.deepEqual(titles, [TITLE], 'homepage should render exactly one <title>');

const description = metaContent('name', 'description');
assert.ok(description, 'homepage should render a meta description');
assert.match(description, /^Trace\b/, 'description should lead with the product name');
assert.match(description, /\bfree\b/i, 'description should say Trace is free');
assert.ok(description.length <= 170, `description is ${description.length} chars; keep it snippet-sized`);

assert.match(
  html,
  new RegExp(`<link rel="canonical" href="${escapeRegExp(SITE)}/?"`),
  'canonical should point at the site root',
);

const robots = metaContent('name', 'robots');
assert.ok(!robots || !/noindex|nofollow/i.test(robots), `homepage must stay indexable (robots="${robots}")`);

assert.equal(metaContent('property', 'og:title'), TITLE);
assert.equal(metaContent('property', 'og:description'), description, 'og:description should match the meta description');
assert.match(metaContent('property', 'og:url') ?? '', new RegExp(`^${escapeRegExp(SITE)}/?$`));
assert.match(metaContent('property', 'og:image') ?? '', new RegExp(`^${escapeRegExp(SITE)}/opengraph-image`));

// ---- Visible page ---------------------------------------------------------

const visibleHtml = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, '')
  .replace(/<template\b[^>]*>[\s\S]*?<\/template>/g, '');
// Editorial and sponsored content can mention any product's pricing, even
// the exact amount Trace once charged. Only check Trace's own product copy.
const productHtml = visibleHtml
  .replace(/<section\b[^>]*\bid="edition"[^>]*>[\s\S]*?<\/section>/g, '')
  .replace(/<a\b[^>]*\brel="[^"]*\bsponsored\b[^"]*"[^>]*>[\s\S]*?<\/a>/g, '');
const productText = textOf(productHtml);

const headings = [...visibleHtml.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map((match) => textOf(match[1]));
assert.equal(headings.length, 1, `homepage should have exactly one <h1>, found ${headings.length}`);
assert.match(headings[0], /\btech\b/i, `<h1> should say what Trace covers, got "${headings[0]}"`);

assert.ok(/<main\b/.test(visibleHtml), 'homepage should render a <main> landmark');
assert.ok(
  [...visibleHtml.matchAll(/<h2\b/g)].length >= 3,
  'homepage should render its section headings (at least three <h2>)',
);
for (const id of ['subscribe', 'faq']) {
  assert.match(visibleHtml, new RegExp(`\\bid="${id}"`), `homepage should keep the #${id} anchor`);
}

// Signup: a real email field inside a form, rendered on the server.
const signupForms = [...visibleHtml.matchAll(/<form\b[^>]*>[\s\S]*?<\/form>/g)]
  .map(([form]) => form.match(/<input\b[^>]*\btype="email"[^>]*>/)?.[0])
  .filter(Boolean);
assert.equal(signupForms.length, 2, 'the opening and closing sections each need an email signup form');
for (const input of signupForms) {
  const id = input.match(/\bid="([^"]+)"/)?.[1];
  assert.ok(
    /\baria-label="[^"]+"/.test(input) || (id && visibleHtml.includes('for="' + id + '"')),
    `email field needs an accessible name: ${input}`,
  );
}

// Free and public product: no leftover paywall or trial copy. Today's brief
// is on the page and news often quotes prices ("$2 trillion", "paid
// subscribers", "$20 a month", "free trial"), so match Trace's own paywall
// phrasing (the old "3 days free, then $2.99/month"), not generic pricing.
const paywallCopy = productText.match(
  /\d+[- ]days? free|then [$£€]\s?\d|[$£€]\s?2\.99\b|start your (?:free )?trial|Trace (?:Pro|Plus|Premium)\b|upgrade to (?:Trace|Pro|premium)|unlock (?:the )?full (?:feed|archive)|subscribe to unlock|sign in to open the live feed/i,
);
assert.equal(paywallCopy, null, `homepage should not show paywall copy, found "${paywallCopy?.[0]}"`);
const paywallLink = [...productHtml.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)]
  .map((match) => match[1])
  .find((href) => /(?:^|\/)(?:pricing|upgrade|checkout|billing)(?:[/?#]|$)|stripe\.com|lemonsqueezy|paddle\.com/i.test(href));
assert.equal(paywallLink, undefined, `homepage should not link to a paywall: ${paywallLink}`);
assert.match(productText, /\bfree\b/i, 'homepage should say Trace is free');

// Links that carry the page: signup legal, product surfaces, archive and guides.
const hrefs = [...visibleHtml.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((match) => decodeEntities(match[1]));
const sitePath = (href) => (href.startsWith(SITE) ? href.slice(SITE.length) || '/' : href);
const hasLink = (test) => hrefs.some((href) => test(sitePath(href)));

// Verify the links inside each menu. Footer links can mask a broken header.
const primary = ['/brief', '/how-it-works', '/agents', '/blog', '/compare', '/newsletters'];
for (const [label, paths] of [['Primary', primary], ['Site', [...primary, '/resources']]]) {
  const menu = [...visibleHtml.matchAll(/<nav\b([^>]*)>([\s\S]*?)<\/nav>/g)]
    .find((match) => match[1].includes(`aria-label="${label}"`));
  assert.ok(menu, `missing ${label} navigation`);
  const links = [...menu[2].matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)].map((match) => sitePath(match[1]));
  for (const path of paths) assert.ok(links.includes(path), `${label} menu should link to ${path}`);
}

const requiredLinks = [
  ['/terms', (href) => href === '/terms'],
  ['/privacy-policy', (href) => href === '/privacy-policy'],
  ['/brief archive or edition', (href) => /^\/brief(?:\/\d{4}-\d{2}-\d{2})?\/?(?:[?#].*)?$/.test(href)],
  ['/brief/customize', (href) => href.startsWith('/brief/customize')],
  ['/feed', (href) => /^\/feed\/?(?:[?#].*)?$/.test(href)],
  ['/agents', (href) => /^\/agents\/?(?:[?#].*)?$/.test(href)],
  ['Chrome Web Store listing', (href) => href.startsWith('https://chromewebstore.google.com/') && href.includes(CHROME_STORE_ID)],
  ['/blog/daily-tech-news-summary-with-sources', (href) => href === '/blog/daily-tech-news-summary-with-sources'],
];
for (const [label, test] of requiredLinks) {
  assert.ok(hasLink(test), `homepage should link to ${label}`);
}

const emptyLinks = hrefs.filter((href) => href === '' || href === '#');
assert.deepEqual(emptyLinks, [], 'homepage should not render empty or bare "#" links');

for (const tag of visibleHtml.matchAll(/<a\b[^>]*\btarget="_blank"[^>]*>/g)) {
  assert.match(tag[0], /\brel="[^"]*\bnoreferrer\b[^"]*"/, `new-tab link should set rel="noreferrer": ${tag[0]}`);
}

// ---- JSON-LD ----------------------------------------------------------------

const schemas = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  .map((match, index) => {
    try {
      return JSON.parse(match[1]);
    } catch (error) {
      throw new Error(`JSON-LD block ${index} is not valid JSON: ${error.message}`);
    }
  });
const byType = (type) => schemas.filter((schema) => schema['@type'] === type);

const applications = byType('SoftwareApplication');
assert.equal(applications.length, 1, 'homepage should render one SoftwareApplication JSON-LD');
const [application] = applications;
assert.equal(application.name, 'Trace');
assert.match(application.url, new RegExp(`^${escapeRegExp(SITE)}/?$`));
assert.ok(application.description, 'SoftwareApplication should have a description');
assert.equal('aggregateRating' in application, false, 'no ratings Trace cannot back up');
assert.equal('review' in application, false, 'no reviews Trace cannot back up');
assert.equal('offers' in application, false, 'no paid offers on a free product');
assert.equal('softwareVersion' in application, false);

const faqs = byType('FAQPage');
assert.equal(faqs.length, 1, 'homepage should render one FAQPage JSON-LD');
const questions = faqs[0].mainEntity;
assert.ok(Array.isArray(questions), 'FAQPage.mainEntity should be a list');
assert.equal(questions.length, 8, 'homepage FAQ schema should list all 8 questions');

// Every FAQ in the schema must be on the page, question and answer, in the
// same order, and the page must not show questions the schema leaves out.
const faqStart = visibleHtml.search(/<section\b[^>]*\bid="faq"/);
assert.ok(faqStart >= 0, 'FAQ should be a <section id="faq">');
const faqEnd = visibleHtml.indexOf('</section>', faqStart);
const faqHtml = visibleHtml.slice(faqStart, faqEnd < 0 ? undefined : faqEnd);
const visibleFaqs = [...faqHtml.matchAll(/<details\b[^>]*>[\s\S]*?<summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)];
const visibleQuestions = visibleFaqs.map((match) => textOf(match[1]));
const normalise = (text) => textOf(String(text));

const names = questions.map((item) => normalise(item.name));
assert.equal(new Set(names).size, names.length, 'FAQ questions should be unique');
assert.deepEqual(visibleQuestions, names, 'visible FAQ questions should match the JSON-LD questions, in order');
for (const [index, item] of questions.entries()) {
  assert.equal(item['@type'], 'Question', `FAQ ${index + 1} should be a Question`);
  assert.equal(item.acceptedAnswer?.['@type'], 'Answer', `FAQ ${index + 1} should have an Answer`);
  const name = normalise(item.name);
  const answer = normalise(item.acceptedAnswer?.text ?? '');
  assert.ok(name.endsWith('?'), `FAQ ${index + 1} question should end with "?": "${name}"`);
  assert.ok(answer.length >= 20, `FAQ ${index + 1} answer is too short: "${answer}"`);
  assert.equal(textOf(visibleFaqs[index][2]), answer, 'each visible answer must match its own FAQ schema entry');
}

const freeFaq = questions.find((item) => /\bfree\b/i.test(item.name));
assert.ok(freeFaq, 'FAQ should answer whether Trace is free');
assert.match(freeFaq.acceptedAnswer.text, /^Yes\b/, 'the free FAQ should answer yes');
assert.doesNotMatch(freeFaq.acceptedAnswer.text, /\$\s?\d|trial|per month|\/month/i);

console.log(`Homepage rendered SEO checks passed (${source instanceof URL ? source.pathname : source}).`);
