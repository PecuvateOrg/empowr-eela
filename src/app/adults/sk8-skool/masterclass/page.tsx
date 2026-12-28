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
import { LADYWELL_ROUTE } from '@/lib/route-data';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Sk8 Skool Masterclass — Empowr',
  description: 'Explore upcoming coach-led roller skating masterclasses from Empowr CIC, from Backward Dips to future one-off skills sessions. See dates, venue information and how to book.',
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

export default async function MasterclassPage() {
  const sessions = await getLiveSessions();
  const offering = sessions.find((item) => ['sk8-skool-masterclass', 'skate-school-masterclass'].includes(item.slug));
  const now = Date.now();
  const next = offering?.dates.filter((date) => date.bookable && Date.parse(date.starts_at) > now)
    .sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at))[0];
  const date = next ? dateFormat.format(new Date(next.starts_at)).replace(',', '') : null;
  // Keep the confirmed launch theme available before Members' theme feed ships.
  // Only this date gets the fallback; future dates use their own label.
  const theme = next ? next.label || (date === 'Saturday 9 January 2027' ? 'Backward Dips' : null) : null;
  const backwards = /^backwards? dips$/i.test(theme ?? '');
  const ladywell = Boolean(next?.venue && /ladywell centre|se4\s*1jf/i.test(next.venue));
  const price = typeof offering?.price_pence === 'number' ? formatPence(offering.price_pence) : null;
  const door = typeof offering?.walk_in_price_pence === 'number' ? formatPence(offering.walk_in_price_pence) : null;
  const ages = offering?.age_min != null
    ? (offering.age_max != null ? `${offering.age_min}–${offering.age_max}` : `${offering.age_min}+`)
    : null;
  const faqs: FaqItem[] = [
    { question: 'What will we work on?', answer: backwards
      ? 'We will break down the backward dip and practise the weight shift, balance and control that help you link it into your backwards skating.'
      : 'Each masterclass focuses on one skating skill, with a coach demonstrating it and giving you time to practise. Check the theme for the date you choose.' },
    { question: 'Who is the masterclass for?', answer: backwards
      ? `This session is for skaters${ages ? ` aged ${ages}` : ''} who can already roll backwards with control. You do not need to know how to dip, but it is not a first-steps class.`
      : `Each theme has its own skill requirements.${ages ? ` Ages ${ages}.` : ''} Check the details for your chosen date before booking.` },
    { question: 'What should I bring?', answer: 'Bring your quad roller skates, water and protective kit. We recommend a helmet, wrist guards, elbow pads and knee pads. Do not assume equipment hire is available; check before booking if you need kit.' },
    { question: 'How do I book?', answer: 'Choose your date through Empowr Members. If you already have an account, sign in. If you are new, create an account to complete your booking.' },
    ...(ladywell ? [{ question: 'Is there parking at The Ladywell Centre?', answer: 'There is free on-site parking at the front of the building, including Blue Badge bays. See Plan your route for the address and public transport options.' }] : []),
  ];
  const section = 'max-w-[880px] mx-auto px-5 pb-12';
  const panel = 'rounded-[20px] bg-card border border-border p-6 sm:p-8';

  return (
    <>
      <Navbar />
      <main>
        <section className="max-w-[880px] mx-auto px-5 pt-10 pb-8 sm:pt-14">
          <Link href="/adults/sk8-skool" className="inline-flex text-sm font-[700] text-blue-dark mb-6">← Sk8 Skool</Link>
          <p className="text-xs font-[800] uppercase tracking-[0.15em] text-blue-dark mb-3">One-off masterclasses{ages ? ` · Ages ${ages}` : ''}</p>
          <h1 className="font-[900] text-black leading-[1.08] mb-4" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>Sk8 Skool <span className="text-blue">Masterclass.</span></h1>
          <p className="text-mid leading-[1.8] max-w-[560px]">Focus on one roller skating skill at a time. Each coach-led masterclass has its own theme, with demonstrations, guided practice and feedback.</p>
        </section>

        <section className={section} aria-labelledby="masterclass-dates">
          <div className="rounded-[20px] bg-blue-dark p-6 sm:p-9 text-center text-white" style={{ boxShadow: 'var(--shadow-blue)' }}>
            <Icon icon="mdi:calendar-clock" width={34} className="mx-auto mb-3" />
            <p className="text-xs font-[800] uppercase tracking-[0.13em] mb-2">Next masterclass</p>
            <h2 id="masterclass-dates" className="text-2xl sm:text-3xl font-[900]">{theme ?? date ?? 'New dates coming soon'}</h2>
            {next && <>
              {theme && <p className="mt-2 font-[800]">{date}</p>}
              <p className="mt-1">{time(next.starts_at)}{next.ends_at ? `–${time(next.ends_at)}` : ''}{ladywell ? ' · The Ladywell Centre' : next.venue ? ` · ${next.venue.split(',')[0]}` : ''}</p>
            </>}
          </div>
        </section>

        <section className={section} aria-labelledby="masterclass-booking">
          <div className={panel} style={{ boxShadow: 'var(--shadow-sm)' }}>
            <h2 id="masterclass-booking" className="text-2xl font-[900] mb-2">Book your masterclass</h2>
            {price && <p className="text-xl font-[900] text-blue-dark mb-2">{price} online{door ? ` · ${door} on the door, subject to space` : ''}</p>}
            <p className="text-mid mb-5">{next ? 'Book one session at a time through your Empowr Members account.' : 'Check Empowr Members for the latest dates.'}</p>
            <a href={offering?.session_url ?? LINKS.skateSchoolMasterclass} className="inline-block bg-blue-dark text-white text-sm font-[800] px-6 py-3 rounded-full no-underline">{next ? 'Book via Members' : 'Check dates in Members'} &rsaquo;</a>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-12" aria-labelledby="masterclass-reviews">
          <h2 id="masterclass-reviews" className="text-center text-2xl font-[900] mb-2">What our community says</h2>
          <p className="text-center text-mid mb-6">Trustpilot reviews of other Empowr skating sessions.</p>
          <AdultsReviewsCarousel />
        </section>

        <section className={section} aria-labelledby="masterclass-faqs">
          <h2 id="masterclass-faqs" className="text-2xl font-[900] mb-4">Frequently asked questions</h2>
          <FaqAccordion items={faqs} />
        </section>

        {next?.venue && <section className={section} aria-labelledby="masterclass-route">
          <h2 id="masterclass-route" className="text-2xl font-[900] mb-4">Plan your route</h2>
          {ladywell ? <RouteInfo {...LADYWELL_ROUTE} /> : <p className={panel}>{next.venue}</p>}
        </section>}

        {/* SUGGESTED PRODUCTS */}
        <section className="w-full min-w-0 max-w-[880px] mx-auto px-5 pb-14" aria-labelledby="suggested-products-heading">
          <p className="text-sm font-[800] uppercase tracking-[0.15em] text-blue-dark mb-3">The Empowr Shop</p>
          <h2 id="suggested-products-heading" className="text-2xl sm:text-3xl font-[900] text-black mb-3">Find kit for your next skate.</h2>
          <p className="text-base text-mid leading-relaxed mb-6">Browse skates, a bag for carrying your kit and Empowr merch. Purchases are optional and separate from your masterclass booking.</p>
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
