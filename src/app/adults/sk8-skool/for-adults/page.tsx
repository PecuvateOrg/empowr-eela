import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AdultsReviewsCarousel from '@/components/AdultsReviewsCarousel';
import FaqAccordion, { type FaqItem } from '@/components/FaqAccordion';
import RouteInfo from '@/components/RouteInfo';
import { LINKS } from '@/lib/links';
import { getLiveSessions } from '@/lib/live-sessions';
import { formatPence } from '@/lib/offerings';
import { HONOR_OAK_ROUTE } from '@/lib/route-data';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Sk8 Skool for Adults — Empowr',
  description: 'Thursday drop-in roller skating lessons at Honor Oak Community Centre. See upcoming dates and book through Empowr Members with optional free skate hire.',
};

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London',
});
const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Europe/London',
});
const time = (iso: string) => timeFormat.format(new Date(iso)).replace(':00', '').replace(/\s/g, '');

const suggestedProducts = [
  {
    name: "Rookie Artistic Roller Skates",
    href: LINKS.rookieArtistic,
    image: "/images/shop/rookie-artistic.jpg",
    label: "Our beginner recommendation",
    description: "A supportive boot for building your balance, control and confidence.",
  },
  {
    name: "Rio Roller Flow Hockey Skate Quad Skates",
    href: LINKS.rioFlow,
    image: "/images/shop/rio-flow.jpg",
    label: "Find your flow",
    description: "Our street skate pick, with a hockey-inspired boot for your next roll.",
  },
  {
    name: "Rookie Classic 78 Backpack",
    href: LINKS.rookieBackpack,
    image: "/images/shop/rookie-backpack.jpg",
    label: "Carry your kit",
    description: "Keep your skates together and make getting to sessions easier.",
  },
  {
    name: "Empowr Sk8fam Tee",
    href: LINKS.sk8famTee,
    image: "/images/shop/empowr-sk8fam-tee.jpg",
    label: "Empowr merch",
    description: "Wear your connection to the Empowr Sk8fam, on and off your skates.",
  },
] as const;

export default async function AdultSk8SkoolPage() {
  const sessions = await getLiveSessions();
  const offering = sessions.find((item) => item.slug === 'sk8-skool-for-adults' && item.bookable);
  const now = Date.now();
  const dates = offering?.dates.filter((date) => date.bookable && Date.parse(date.starts_at) > now)
    .sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at)) ?? [];
  const next = dates[0];
  const honorOak = Boolean(next?.venue && /honor oak community centre|se4\s*2jd/i.test(next.venue));
  const price = typeof offering?.price_pence === 'number' ? formatPence(offering.price_pence) : null;
  const door = typeof offering?.walk_in_price_pence === 'number' ? formatPence(offering.walk_in_price_pence) : null;
  const ages = offering?.age_min != null
    ? (offering.age_max != null ? `${offering.age_min}–${offering.age_max}` : `${offering.age_min}+`)
    : null;
  const faqs: FaqItem[] = [
    { question: 'Do I have to book a course?', answer: 'No. Book one Thursday at a time. Come back whenever you want to keep learning and build confidence.' },
    { question: 'What will we work on?', answer: 'Our coaches work with smaller groups based on ability, so you can build stronger foundations and refine your skills at your own pace.' },
    { question: 'Do you offer skate hire?', answer: 'Yes. Reserve a free pair of quad skates in your UK size when you book online, subject to availability. You can also bring your own quad skates. Inline skates are not permitted.' },
    { question: 'What protective gear should I bring?', answer: 'Full protective gear is strongly recommended for skaters aged 16 and over. Skaters under 16 must wear a skate helmet (not a bike helmet), knee pads, elbow pads and wrist guards.' },
    { question: 'How do I book?', answer: 'Choose a date below. Sign in to Empowr Members, or create an account if you are new, to book and select skate hire.' },
  ];
  const section = 'max-w-[880px] mx-auto px-5 pb-12';
  const panel = 'rounded-[20px] bg-card border border-border p-6 sm:p-8';

  return (
    <>
      <Navbar />
      <main>
        <section className="max-w-[880px] mx-auto px-5 pt-10 pb-8 sm:pt-14">
          <Link href="/adults/sk8-skool" className="inline-flex text-sm font-[700] text-blue-dark mb-6">← Sk8 Skool</Link>
          <p className="text-xs font-[800] uppercase tracking-[0.15em] text-blue-dark mb-3">Thursday drop-in lessons{ages ? ` · Ages ${ages}` : ''}</p>
          <h1 className="font-[900] text-black leading-[1.08] mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>Sk8 Skool <span className="text-blue">for Adults.</span></h1>
          <p className="text-mid leading-[1.8] max-w-[560px]">Build stronger foundations and grow your confidence on skates. We coach in smaller groups tailored to your ability, so you can learn at your own pace without committing to a course.</p>
        </section>

        <section className={section} aria-labelledby="adult-booking">
          <div className={panel} style={{ boxShadow: 'var(--shadow-sm)' }}>
            <h2 id="adult-booking" className="text-2xl font-[900] mb-2">Choose your Thursday</h2>
            {price && <p className="text-xl font-[900] text-blue-dark mb-2">{price} online{door ? ` · ${door} on the door, subject to space` : ''}</p>}
            <p className="text-mid mb-5">Free quad skate hire is available when you book online, subject to size availability.</p>
            {dates.length ? <ul className="grid gap-3">
              {dates.map((date) => (
                <li key={date.book_url} className="flex flex-wrap gap-3 items-center justify-between rounded-xl border border-border p-4">
                  <div>
                    <p className="font-[800]">{dateFormat.format(new Date(date.starts_at)).replace(',', '')}</p>
                    <p className="text-mid">{time(date.starts_at)}{date.ends_at ? `–${time(date.ends_at)}` : ''}{date.venue ? ` · ${date.venue.split(',')[0]}` : ''}</p>
                  </div>
                  <a href={date.book_url} aria-label={`Book ${dateFormat.format(new Date(date.starts_at))} via Members`} className="inline-block bg-blue-dark text-white text-sm font-[800] px-6 py-3 rounded-full no-underline">Book via Members &rsaquo;</a>
                </li>
              ))}
            </ul> : <p>No upcoming dates are available to book right now.</p>}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-12" aria-labelledby="adult-reviews">
          <h2 id="adult-reviews" className="text-center text-2xl font-[900] mb-2">What our community says</h2>
          <p className="text-center text-mid mb-6">Trustpilot reviews of other Empowr skating sessions.</p>
          <AdultsReviewsCarousel />
        </section>

        <section className={section} aria-labelledby="adult-faqs">
          <h2 id="adult-faqs" className="text-2xl font-[900] mb-4">Frequently asked questions</h2>
          <FaqAccordion items={faqs} />
        </section>

        {next?.venue && <section className={section} aria-labelledby="adult-route">
          <h2 id="adult-route" className="text-2xl font-[900] mb-4">Plan your route</h2>
          {honorOak ? <RouteInfo {...HONOR_OAK_ROUTE} /> : <p className={panel}>{next.venue}</p>}
        </section>}

        {/* SUGGESTED PRODUCTS */}
        <section className="w-full min-w-0 max-w-[880px] mx-auto px-5 pb-14" aria-labelledby="suggested-products-heading">
          <p className="text-sm font-[800] uppercase tracking-[0.15em] text-blue-dark mb-3">The Empowr Shop</p>
          <h2 id="suggested-products-heading" className="text-2xl sm:text-3xl font-[900] text-black mb-3">Find kit for your next skate.</h2>
          <p className="text-base text-mid leading-relaxed mb-6">Browse skates, a bag for carrying your kit and Empowr merch. Purchases are optional and separate from your session booking.</p>
          <p id="suggested-products-help" className="text-sm text-mid mb-3">Swipe or scroll to explore all four products. You can also tab through the links.</p>
          <div className="flex w-full min-w-0 max-w-full gap-4 overflow-x-auto overscroll-x-contain snap-x snap-proximity pb-4" tabIndex={0} role="region" aria-label="Suggested products" aria-describedby="suggested-products-help">
            {/* Keep each absolute sr-only label inside its card so offscreen cards cannot widen the page. */}
            {suggestedProducts.map((product) => (
              <a key={product.href} href={product.href} className="group relative w-64 max-w-full shrink-0 snap-start rounded-[20px] border border-border bg-card overflow-hidden no-underline flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-dark hover:border-blue-dark transition-colors">
                <div className="h-40 bg-white p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.image} alt={product.name} width={600} height={450} loading="lazy" className="w-full h-full object-contain" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <p className="text-sm font-[800] text-blue-dark mb-2">{product.label}</p>
                  <h3 className="text-lg font-[900] text-black mb-2">{product.name}</h3>
                  <p className="text-base text-mid leading-relaxed mb-4 flex-1">{product.description}</p>
                  <span className="text-base font-[800] text-blue-dark underline underline-offset-4 group-hover:decoration-2">View product<span className="sr-only">: {product.name}</span></span>
                </div>
              </a>
            ))}
          </div>
          <a href={LINKS.shop} className="inline-block mt-5 font-[800] text-blue-dark underline">Visit the Empowr Shop</a>
          <p className="text-sm text-mid mt-4">Current sizes, colours, prices and availability are shown on each product page.</p>
        </section>


      </main>
      <Footer />
    </>
  );
}
