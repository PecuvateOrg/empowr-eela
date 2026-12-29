import type { Metadata } from 'next';
import { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SessionFinder, { FinderView } from '@/components/SessionFinder';
import { getOfferings, SCHEMA_TYPE } from '@/lib/offerings';
import { getLiveSessions } from '@/lib/live-sessions';
import { buildRows } from '@/lib/finder';
import { finderEventImagePath } from '@/lib/finder-artwork';
import { SITE_URL } from '@/lib/site-index';
import { districts, parseVenue, placeFor } from '@/lib/venue-place';

// Every session in one place, filterable by who, age, day and type, each with
// its next dates and a Book button (target: 1–2 clicks to a date). Built at
// render from the KB feed and Members; filtering happens in the browser and
// lives in the URL, so the chat widget can link to a filtered view.
//
// Hourly, for the live dates (LIVE_REVALIDATE). A feed failure throws, so the
// last good page keeps being served.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Find a session',
  description:
    'Every Empowr roller skating session in one place — filter by age, day and type, see the next dates and book in a click.',
};

export default async function FindASessionPage() {
  const [kb, live] = await Promise.all([getOfferings(), getLiveSessions()]);
  const rows = buildRows(kb, live);
  const area = await districts(
    rows
      .flatMap((row) => row.dates.map((date) => parseVenue(date.venue ?? row.slots[0].venue).postcode))
      .filter((p): p is string => !!p),
  );
  const events = rows.flatMap((row) => {
    const price = kb.find(({ offering }) => offering === row.offering)?.onlinePence;
    return row.dates.map((date) => {
      return {
        '@type': SCHEMA_TYPE[row.type],
        name: date.label ? `${row.title} — ${date.label}` : row.title,
        url: `${SITE_URL}/find-a-session`,
        image: new URL(finderEventImagePath(row.offering, date.label), SITE_URL).href,
        startDate: date.startsAt,
        ...(date.endsAt ? { endDate: date.endsAt } : {}),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        location: placeFor(date.venue ?? row.slots[0].venue, area),
        organizer: { '@type': 'Organization', name: 'Empowr CIC', url: 'https://empowrcic.org' },
        offers: {
          '@type': 'Offer',
          url: date.bookUrl,
          ...(price == null ? {} : { price: (price / 100).toFixed(2), priceCurrency: 'GBP' }),
        },
      };
    });
  });

  return (
    <>
      <Navbar />
      {events.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': events }).replace(/</g, '\\u003c'),
          }}
        />
      )}
      <main>
        <section className="max-w-[880px] mx-auto px-5 pt-10 pb-6 sm:pt-14">
          <p className="text-[11px] font-[800] uppercase tracking-[0.18em] text-red mb-3">Find a session</p>
          <h1 className="font-[900] text-black leading-[1.08] mb-4" style={{ fontSize: 'clamp(2rem, 6vw, 3rem)' }}>
            What would you like to skate?
          </h1>
          <p className="text-mid leading-[1.8] max-w-[560px]">
            Pick who&apos;s skating, their age or a day, and book a date straight from here.
          </p>
        </section>
        {/* useSearchParams needs a boundary for the page to stay static; the
            fallback is the unfiltered list, so it is in the HTML. */}
        <Suspense fallback={<FinderView rows={rows} f={{}} />}>
          <SessionFinder rows={rows} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
