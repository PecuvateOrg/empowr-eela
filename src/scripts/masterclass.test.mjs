// After generating the site index, run with npx tsx scripts/masterclass.test.mjs
import assert from 'node:assert/strict';
import { buildRows, matches } from '../lib/finder.ts';
import { checkOfferingPages, OFFERING_PAGES } from '../lib/offering-pages.ts';

const slug = 'sk8-skool-masterclass';
const now = Date.parse('2030-01-01T00:00Z');
const date = {
  starts_at: '2030-06-01T14:00:00Z', ends_at: '2030-06-01T16:00:00Z',
  label: 'New theme', venue: 'Example Hall, London SE4 1JF', places_left: 5,
  bookable: true, book_url: 'https://example.org/book/1',
};
const lesson = {
  slug, title: 'Sk8 Skool Masterclass', age_min: 15, age_max: null,
  bookable: true, price_pence: 1234, session_url: 'https://example.org/session',
  dates: [date, { ...date, bookable: false }, { ...date, starts_at: '2029-01-01T12:00Z' }],
};
const [row] = buildRows([], [lesson], now);
assert.equal(row.see, '/adults/sk8-skool/masterclass');
assert.equal(row.price, '£12.34');
assert.equal(row.dates.length, 1);
assert.equal(row.dates[0].label, date.label);
assert.equal(row.dates[0].bookUrl, date.book_url);
assert(matches(row, { age: 15, who: 'adults', day: 'saturday', type: 'lesson' }));
assert(!matches(row, { age: 14 }));
for (const change of [{ age_min: null }, { dates: [] }, { bookable: false }, { slug: 'other' }]) {
  assert.deepEqual(buildRows([], [{ ...lesson, ...change }], now), []);
}
const kb = { offering: slug, day: 'Saturday', ages: '16+', type: 'Lesson', onlinePence: 900, subscriptionMonthlyPence: null };
const joined = buildRows([kb, kb], [lesson], now);
assert.equal(joined.length, 1);
assert.equal(joined[0].dates.length, 1);
assert.equal(joined[0].minAge, 16);
const required = Object.keys(OFFERING_PAGES).filter(s => s !== slug).map(offering => ({ offering }));
checkOfferingPages(required);
checkOfferingPages([...required, kb]);
assert.throws(() => checkOfferingPages(required.slice(1)), /missing from the feed/);
