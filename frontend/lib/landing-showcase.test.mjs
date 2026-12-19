import assert from 'node:assert/strict';
import test from 'node:test';
import { buildShowcaseEdition, showcaseDateLabel, showcaseDek, showcaseSponsors, SHOWCASE_TOPICS } from './landing-showcase.ts';

const NOW = Date.parse('2026-12-16T10:00:00Z');

function story(id, cat, overrides = {}) {
  return { id, title: `Story ${id}`, img: `https://img.example/${id}.jpg`, cat, sources: ['a.com', 'b.com'], ts: NOW - 3_600_000 * 4, ...overrides };
}

test('seven filters in the approved order, no Top articles', () => {
  assert.deepEqual(SHOWCASE_TOPICS.map((t) => t.label), ['All', 'AI', 'Markets', 'Tech', 'Startups', 'Robotics', 'Design']);
  const edition = buildShowcaseEdition([], '2026-12-16', NOW);
  assert.deepEqual(edition.topics.map((t) => t.tab), ['all', 'ai', 'markets', 'tech', 'startups', 'robotics', 'ux-design']);
  assert.ok(edition.topics.every((t) => t.stories.length === 0));
  assert.equal(edition.stories.length, 0);
});

test('each filter shows a lead and up to four more from its lane, each story shipped once', () => {
  const stories = [
    ...['a1', 'a2', 'a3', 'a4', 'a5', 'a6'].map((id) => story(id, 'ai', { source: 'Reuters', body: `Lab ${id} shipped a model. It runs on phones.` })),
    story('m1', 'markets', { sources: ['x.com'], source: 'Bloomberg' }),
    story('d1', 'ux-design', { img: null, sources: ['a.com', 'b.com', 'c.com'] }),
    story('', 'tech'),
    story('t-blank', 'tech', { title: '   ' }),
  ];
  const edition = buildShowcaseEdition(stories, '2026-12-16', NOW);
  const byTab = Object.fromEntries(edition.topics.map((t) => [t.tab, t.stories.map((i) => edition.stories[i])]));
  assert.equal(byTab.all.length, 5);
  assert.equal(byTab.ai.length, 5);
  assert.ok(byTab.ai.every((s) => s.lane === 'AI'));
  assert.deepEqual(byTab.markets.map((s) => s.credit), ['Bloomberg']);
  assert.equal(byTab.ai[0].credit, 'Reuters · 2 sources');
  assert.equal(byTab['ux-design'][0].credit, '3 sources');
  assert.equal(byTab['ux-design'][0].img, null);
  assert.equal(byTab.ai[0].dek, `Lab ${byTab.ai[0].id} shipped a model. It runs on phones.`);
  const leads = new Set(edition.topics.map((t) => t.stories[0]).filter((i) => i !== undefined));
  edition.stories.forEach((s, i) => {
    if (!leads.has(i)) assert.equal(s.dek, '', 'only leads ship a summary');
  });
  assert.equal(byTab.tech.length, 0, 'stories without an id or headline are skipped');
  assert.equal(byTab.startups.length, 0);
  assert.equal(new Set(edition.stories.map((s) => s.id)).size, edition.stories.length);
  assert.deepEqual(Object.keys(edition.stories[0]).sort(), ['credit', 'dek', 'id', 'img', 'lane', 'title']);
});

test('a story that is only listed in one filter but leads another still gets its summary', () => {
  const stories = [
    story('big', 'ai', { importance: 90, body: 'The first fact. The second fact.' }),
    story('mk', 'markets', { importance: 80, body: 'Stocks fell on Monday. Bonds rose.' }),
  ];
  const edition = buildShowcaseEdition(stories, '2026-12-16', NOW);
  const mk = edition.stories.find((s) => s.id === 'mk');
  assert.equal(mk.dek, 'Stocks fell on Monday. Bonds rose.');
});

test('dek: one or two whole sentences, never cut mid-sentence', () => {
  assert.equal(showcaseDek('T', ''), '');
  assert.equal(showcaseDek('T', 'One. Two. Three.'), 'One. Two.');
  assert.equal(showcaseDek('T', '**Bold** claim made here.'), 'Bold claim made here.');
  // A source's cut-off text is dropped, not shown.
  assert.equal(showcaseDek('T', 'The company said it would'), '');
  assert.equal(showcaseDek('T', 'The deal closed on Friday. The company said it would…'), 'The deal closed on Friday.');
  assert.equal(showcaseDek('T', 'The deal closed on Friday. Shares rose...'), 'The deal closed on Friday.');
  // Second sentence only when both fit.
  const long = `${'A fact that runs on '.repeat(12).trim()} and ends.`;
  assert.equal(showcaseDek('T', `${long} Short second.`), long);
  // One sentence too long for the spot: nothing rather than a cut.
  assert.equal(showcaseDek('T', `${'word '.repeat(70).trim()}.`), '');
  // Numbers and abbreviations do not split sentences.
  assert.equal(showcaseDek('T', 'Shares hit $2.85 at T. Rowe Price. Volume doubled.'), 'Shares hit $2.85 at T. Rowe Price. Volume doubled.');
  // A first sentence that restates the headline is skipped.
  assert.equal(
    showcaseDek('Nvidia launches Rubin chips for data centers', 'Nvidia launches Rubin chips for data centers. Buyers get them in March. Prices were not shared.'),
    'Buyers get them in March. Prices were not shared.',
  );
});

test('a story judged worthless never leads All', () => {
  const edition = buildShowcaseEdition([story('bad', 'ai', { sendWorthy: 0 }), story('ok', 'ai')], '2026-12-16', NOW);
  const all = edition.topics[0].stories.map((i) => edition.stories[i].id);
  assert.deepEqual(all, ['ok']);
});

test('date label is the feed day, in UTC, with weekday', () => {
  assert.equal(showcaseDateLabel('2026-12-16'), 'Wednesday, 16 December 2026');
  assert.equal(showcaseDateLabel('2026-02-30'), '');
  assert.equal(showcaseDateLabel(''), '');
  assert.equal(buildShowcaseEdition([], 'nope', NOW).dateLabel, '');
});

test('sponsors: own icon and line for Trovemarks, the sponsor\'s own line otherwise', () => {
  const sponsors = showcaseSponsors([
    { id: 'trove12345', title: 'Trovemarks', url: 'https://trovemarks.com', sub: 'bookmark manager' },
    { id: 'other12345', title: ' Other ', url: 'https://www.other.dev/?ref=x', sub: 'ship faster with a long description that goes on and on past the limit we set for one short line here' },
    { id: 'bad1234567', title: 'Bad', url: 'javascript:alert(1)', sub: '' },
    { id: 'notitle123', title: '', url: 'https://x.com', sub: '' },
  ]);
  assert.equal(sponsors.length, 2);
  const [trove, other] = sponsors;
  assert.equal(trove.icon, '/sponsors/trovemarks.png');
  assert.equal(trove.line, 'Turn your bookmarks into collections you can share.');
  assert.match(trove.href, /utm_content=home_landing/);
  assert.equal(other.name, 'Other');
  assert.equal(other.domain, 'other.dev');
  assert.equal(other.icon, null);
  assert.ok(other.line.startsWith('Ship faster'));
  assert.ok(other.line.endsWith('…') && other.line.length <= 91);
  assert.match(other.href, /ref=x/);
  assert.deepEqual(showcaseSponsors([]), []);
});
