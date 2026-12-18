import type { Metadata } from 'next';
import SessionJsonLd from '@/components/SessionJsonLd';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AdultsReviewsCarousel from '@/components/AdultsReviewsCarousel';
import FaqAccordion, { type FaqItem } from '@/components/FaqAccordion';
import RouteInfo from '@/components/RouteInfo';
import { LINKS } from '@/lib/links';
import { HONOR_OAK_ROUTE } from '@/lib/route-data';
import { liveDates } from '@/lib/live-sessions';
import { sessionPrices, sessionAges, courseBlocks, sessionSlot, venueName, type SessionSlot } from '@/lib/live-sessions';

// Hourly, for the live dates in SessionJsonLd and the next-intake labels (LIVE_REVALIDATE).
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Beginners Foundation — Sk8 Skool',
  description:
    'Our indoor beginners course with Empowr CIC — build balance, control and confidence from your first steps on skates.',
};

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

const pillars = [
  { icon: 'mdi:seed-outline', label: 'Entry level' },
  { icon: 'mdi:home-outline', label: 'Indoors, all weather' },
  { icon: 'mdi:account-group', label: 'Small, progressive classes' },
];

const chips = (slot: SessionSlot) => [
  { icon: 'mdi:calendar-clock', label: `Every ${slot.day} · ${slot.time}` },
  { icon: 'mdi:swap-horizontal', label: 'Parts alternate each intake' },
  { icon: 'mdi:account-group', label: 'Complete beginners' },
];

// Intake dates are sourced from Members. Support existing Level labels while
// switching public-facing wording to Part 1 and Part 2.
const intakeLabel = (iso: string | undefined) =>
  iso
    ? `Next intake: ${new Intl.DateTimeFormat('en-GB', {
        weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Europe/London',
      }).format(new Date(iso)).replace(',', '')}`
    : 'New dates coming soon';

const faqs: FaqItem[] = [
  {
    question: 'Is Beginners Foundation suitable for complete beginners?',
    answer:
      'Yes! Beginners Foundation is specifically designed for complete beginners and anyone who wants to improve their basic skating skills, confidence and control.',
  },
  {
    question: 'What will I learn during the course?',
    answer:
      "During the Beginners Foundation course, you'll learn:\nBubbles\nCrossovers\nTransitions\nBalance and control\nManuals\nPivots\n\nEach skill will be demonstrated and broken down into manageable steps, with time to practise and receive guidance from your coach.",
  },
  {
    question: 'Is coaching included?',
    answer:
      'Yes. Beginners Foundation is a structured course led by an Empowr coach. Each skill will be demonstrated and broken down into manageable steps, with time to practise and receive guidance.',
  },
  {
    question: 'Do I need to bring my own skates and protective equipment?',
    answer:
      'Free skate hire is available for Beginners Foundation Part 1 only, when booking the full paid course, subject to size availability (UK 3-10). Select your skate size once when booking for the whole course. Skate hire is not available for Part 2, subscriptions or walk-ins; please bring your own roller skates for these. We strongly recommend wearing a helmet, wrist guards, elbow pads and knee pads, particularly while learning.',
  },
  {
    question: 'What is the age requirement?',
    answer:
      'Beginners Foundation is open to participants aged 15 and over. Anyone under 18 must provide the required consent from a parent or guardian.',
  },
  {
    question: 'Do I need to attend every week?',
    answer:
      'Yes. Beginners Foundation is delivered as a progressive course, with each class building on the skills covered during the previous week. We therefore recommend attending every scheduled class. Individual classes are sold as part of the block, so a missed class cannot be transferred, refunded or replaced. The course itself can be cancelled from your account up to 48 hours before it begins, for a full refund.',
  },
  {
    question: 'Do I need to complete both parts?',
    answer:
      "Part 1 welcomes absolute beginners and improvers. Our coaches work in smaller groups, tailoring exercises to ability. Part 1 is about strong fundamentals, not easy skating: balance, weight shifting, bubbles, stopping, manuals and crossovers. Part 2 builds on those foundations with greater control and more connected movement. We encourage repeating Part 1, even after taking Part 2, because four weeks is not always enough to practise and consolidate every skill. Both parts run on Tuesdays and alternate between intakes; see the upcoming dates above.",
  },
  {
    question: 'Can friends or family come to watch?',
    answer:
      'Unfortunately, non-skating spectators are not permitted on-site because the venue does not have adequate space to safely accommodate spectators during the course.',
  },
];

export default async function BeginnersFoundationsPage() {
  const [part1Dates, part2Dates, legacy1Dates, legacy2Dates, price] = await Promise.all([
    liveDates('beginners-foundation', 1, 'Part 1'),
    liveDates('beginners-foundation', 1, 'Part 2'),
    liveDates('beginners-foundation', 1, 'Level 1'),
    liveDates('beginners-foundation', 1, 'Level 2'),
    sessionPrices('beginners-foundation'),
  ]);
  const l1 = [...part1Dates, ...legacy1Dates].sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0];
  const l2 = [...part2Dates, ...legacy2Dates].sort((a, b) => a.startsAt.localeCompare(b.startsAt))[0];
  const [ages, upcomingBlocks, slot] = await Promise.all([
    sessionAges('beginners-foundation'),
    courseBlocks('beginners-foundation'),
    sessionSlot('beginners-foundation', { day: 'Tuesday', time: '7:30–9:30 PM', venue: 'Honor Oak Community Centre, 50 Turnham Road, London, SE4 2JD' }),
  ]);
  // Only advertise intakes which have not yet started. An in-progress December
  // block stays available in Members for existing participants but should not
  // appear ahead of the upcoming January intake on EELA.
  const futureBlocks = upcomingBlocks.filter((block) => Date.parse(block.startsAt) > Date.now());

  return (
    <>
      <Navbar />
      <SessionJsonLd offering="beginners-foundation" path="/adults/sk8-skool/beginners-foundations" />

      <main className="min-w-0">
        {/* HERO */}
        <section className="max-w-[880px] mx-auto px-5 pt-10 pb-8 sm:pt-14 sm:pb-10">
          <Link
            href="/adults/sk8-skool"
            className="inline-flex items-center gap-1.5 text-sm font-[700] text-blue no-underline mb-6 hover:opacity-80 transition-opacity"
          >
            ← Sk8 Skool
          </Link>

          <p className="text-[11px] font-[800] uppercase tracking-[0.18em] text-red mb-3">
            Indoor Course · Ages {ages}
          </p>
          <h1
            className="font-[900] text-black leading-[1.08] mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            Beginners<br />
            <span className="text-blue">Foundations.</span>
          </h1>
          <p
            className="text-mid leading-[1.8] max-w-[560px]"
            style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1rem)' }}
          >
            A coached roller skating course for adults in Lewisham, south-east London. New to
            skating or looking to improve? Part 1 is for absolute beginners and
            improvers alike. We use smaller groups and exercises tailored to your level,
            helping you strengthen balance, weight shifting, bubbles, stopping, manuals
            and crossovers. Part 1 means fundamentals, not necessarily easy — and
            repeating the course is encouraged so you can practise at your own pace.
          </p>
        </section>

        {/* PILLARS */}
        <div className="border-y border-border bg-blue-pale/60 py-4 px-5 mb-8">
          <div className="max-w-[880px] mx-auto grid grid-cols-3 gap-2 sm:gap-6 text-center">
            {pillars.map(({ icon, label }) => (
              <div key={label} className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2">
                <Icon icon={icon} width={16} className="text-blue shrink-0" />
                <span className="text-[10px] sm:text-xs font-[800] uppercase tracking-[0.1em] text-mid leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* INFO CHIPS */}
        <section className="max-w-[880px] mx-auto px-5 pb-10">
          <div className="flex flex-wrap gap-3">
            {chips(slot).map(({ icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-[700] text-mid"
              >
                <Icon icon={icon} width={16} className="text-blue shrink-0" />
                {label}
              </span>
            ))}
          </div>
        </section>

        {/* BOOKING OPTIONS */}
        <section className="max-w-[880px] mx-auto px-5 pb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <p className="text-[11px] font-[800] uppercase tracking-[0.15em] text-muted whitespace-nowrap">
              🎟 The two parts
            </p>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Part 1 — foundations for beginners and improvers */}
            <div
              className="rounded-[20px] bg-card border border-border p-6 sm:p-8 flex flex-col"
              style={{ boxShadow: 'var(--shadow-sm)' }}
            >
              <Icon icon="mdi:numeric-1-circle" width={36} className="text-blue mb-4" />
              <span className="text-[10px] font-[800] uppercase tracking-[0.18em] text-muted mb-2">
                {intakeLabel(l1?.startsAt)}
              </span>
              <h2 className="text-[1.25rem] font-[900] text-black leading-[1.15] mb-1">
                Part 1
              </h2>
              <p className="text-2xl font-[900] text-red mb-3">{price.online} / course</p>
              <p className="text-sm text-mid leading-[1.7] mb-2 flex-1">
                For absolute beginners and improvers. Small groups tailor balance, weight shifting,
                bubbles, stops, manuals and crossovers to your ability. Repeating Part 1
                is encouraged — strong foundations take time and practice.
              </p>
              <a
                href={LINKS.beginnersFoundations}
                target="_blank"
                rel="noopener"
                className="inline-block bg-blue text-warm-white text-sm font-[800] px-6 py-3 rounded-full no-underline text-center transition-opacity hover:opacity-90 self-start"
                style={{ boxShadow: 'var(--shadow-blue)' }}
              >
                Book now &rsaquo;
              </a>
            </div>

            {/* Part 2 — developing foundations further */}
            <div
              className="rounded-[20px] bg-blue p-6 sm:p-8 flex flex-col"
              style={{ boxShadow: 'var(--shadow-blue)' }}
            >
              <Icon icon="mdi:numeric-2-circle" width={36} className="text-white/80 mb-4" />
              <span className="text-[10px] font-[800] uppercase tracking-[0.18em] text-white/60 mb-2">
                {intakeLabel(l2?.startsAt)}
              </span>
              <h2 className="text-[1.25rem] font-[900] text-white leading-[1.15] mb-1">
                Part 2
              </h2>
              <p className="text-2xl font-[900] text-white mb-3">{price.online} / course</p>
              <p className="text-sm text-white/80 leading-[1.7] mb-2 flex-1">
                For skaters ready to build on their foundations, combine movements and improve
                control and technique. Returning to Part 1 for extra practice is welcome.
              </p>
              <a
                href={LINKS.beginnersFoundations}
                target="_blank"
                rel="noopener"
                className="inline-block bg-white text-blue text-sm font-[800] px-6 py-3 rounded-full no-underline text-center transition-opacity hover:opacity-90 self-start"
              >
                Book now &rsaquo;
              </a>
            </div>

          </div>

          <p className="text-sm text-mid text-center mt-6">
            {/*
              The missed-class rule below was already accurate — a course is
              sold as a block (Programme Policies v1.2 §5). What was missing,
              until 2026-09-17, is that the COURSE can be cancelled: up to 48
              hours before it begins, not before a given class. The two read
              alike and mean different things. Source: vaults/EMPOWR CIC/
              entities/sessions.md, "Cancellation & Refund Policy".
            */}
            Both parts run on {slot.day}s at {venueName(slot.venue)} and alternate between
            intakes, so only one part runs at a time. Missed classes cannot be transferred
            or refunded, but you can cancel the whole course from your account up to 48
            hours before it begins.
          </p>
        </section>

        {/* SUGGESTED PRODUCTS */}
        <section className="w-full min-w-0 max-w-[880px] mx-auto px-5 pb-14" aria-labelledby="suggested-products-heading">
          <p className="text-sm font-[800] uppercase tracking-[0.15em] text-blue-dark mb-3">The Empowr Shop</p>
          <h2 id="suggested-products-heading" className="text-2xl sm:text-3xl font-[900] text-black mb-3">Get ready for your skating journey.</h2>
          <p className="text-base text-mid leading-relaxed mb-6">Thinking about your own kit? Explore our recommended skates, a backpack for your sessions and a little Empowr pride. These are optional purchases; see the course information above for skate hire details.</p>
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
          <p className="text-sm text-mid mt-4">Current sizes, colours, prices and availability are shown on each product page.</p>
        </section>

        {/* INTAKE DATES */}
        <section className="max-w-[880px] mx-auto px-5 pb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <p className="text-[11px] font-[800] uppercase tracking-[0.15em] text-muted whitespace-nowrap">
              📅 Upcoming intake dates
            </p>
            <div className="flex-1 h-px bg-border" />
          </div>

          <ul className="rounded-[20px] bg-card border border-border overflow-hidden">
            {futureBlocks.length === 0 && (
              <li className="px-5 py-4 sm:px-7 text-sm font-[700] text-mid">New dates coming soon</li>
            )}
            {futureBlocks.map(({ dates, level }, i) => (
              <li
                key={dates}
                className={`flex flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-7 ${
                  i > 0 ? 'border-t border-border' : ''
                }`}
              >
                <span className="text-sm font-[700] text-mid">{dates}</span>
                <span
                  className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-[800] ${
                    level === 2 ? 'bg-blue text-warm-white' : 'bg-blue-pale text-blue'
                  }`}
                >
                  Part {level}
                </span>
              </li>
            ))}
          </ul>

          <p className="text-sm text-mid text-center mt-6">
            Every block is four weeks, {slot.day}s {slot.time}. Part 1 and Part 2 run as
            separate intakes. You can repeat Part 1 to strengthen your fundamentals,
            even if you have already taken Part 2.
          </p>
        </section>

        {/* REVIEWS */}
        <section className="max-w-6xl mx-auto px-6 pb-14">
          <div className="flex items-center gap-3 mb-8">
            <div className="flex-1 h-px bg-border" />
            <p className="text-[11px] font-[800] uppercase tracking-[0.15em] text-muted whitespace-nowrap">
              What our community says
            </p>
            <div className="flex-1 h-px bg-border" />
          </div>
          <AdultsReviewsCarousel />
        </section>

        {/* FAQ */}
        <section className="max-w-[880px] mx-auto px-5 pb-8">
          <p className="text-[11px] font-[800] uppercase tracking-[0.18em] text-red mb-4">
            FAQ
          </p>
          <FaqAccordion items={faqs} />
        </section>

        {/* PLAN YOUR ROUTE */}
        <section className="max-w-[880px] mx-auto px-5 pb-14">
          <p className="text-[11px] font-[800] uppercase tracking-[0.18em] text-red mb-4">
            Plan Your Route
          </p>
          <RouteInfo {...HONOR_OAK_ROUTE} />
        </section>

      </main>

      <Footer />
    </>
  );
}
