import Link from 'next/link';
import { Icon } from '@iconify/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Sk8SkoolClassReviewsCarousel from '@/components/Sk8SkoolClassReviewsCarousel';
import FaqAccordion, { type FaqItem } from '@/components/FaqAccordion';
import RouteInfo from '@/components/RouteInfo';
import { LINKS } from '@/lib/links';
import { sessionPrices, sessionAges, sessionSlot, venueName, type SessionPrices } from '@/lib/live-sessions';
import { LADYWELL_ROUTE } from '@/lib/route-data';

const chips = (ages: string, time: string, venue: string) => [
  { icon: 'mdi:clock-outline', label: time },
  { icon: 'mdi:map-marker', label: `${venueName(venue)} (indoors)` },
  { icon: 'mdi:account-group', label: `All ages, ${ages}` },
];

const faqs = (price: SessionPrices): FaqItem[] => [
  {
    question: 'Who is Sk8 Skool for?',
    answer:
      'Sk8 Skool is a beginner-only roller-skating class for people of all ages. It is designed for complete beginners who want to build their confidence, balance and control on skates.',
  },
  {
    question: 'What will I learn?',
    answer:
      "During Sk8 Skool, you'll work on balance and control at a level suited to your ability, helping you develop confidence on your skates.\n\nYou'll build your skills through repetition, games and challenges adapted to your level, with guidance from your coach.",
  },
  {
    question: 'Is coaching included?',
    answer:
      "Yes. Sk8 Skool is a structured class led by an Empowr coach. You'll receive demonstrations, guidance and support throughout each class.",
  },
  {
    question: 'Do adults and children skate together?',
    answer:
      'Yes. All Sk8 Skool students share the same skating space. However, students are usually split into groups based on age or ability, allowing our coaches to provide a more tailored learning experience.',
  },
  {
    question: 'Do I need to bring my own skates and protective equipment?',
    answer:
      'Yes. All participants must bring their own quad roller skates and protective equipment. Inline skates are not permitted.\n\nAll participants under 16 must wear full protective equipment throughout the class, including:\nA helmet\nWrist guards\nElbow pads\nKnee pads\n\nSkate and protective equipment hire are not available.',
  },
  {
    question: 'How many classes should I attend?',
    answer:
      'We recommend attending at least eight classes to begin seeing progress. However, everyone develops at their own pace, so regular attendance is advised to help you build your skills, confidence and control.',
  },
  {
    question: 'Can parents stay and watch?',
    answer:
      'Yes. There is a small seating area where parents or guardians can remain and watch the session. However, parents are not required to stay. Children can be left with our team and collected when the class has finished. Please note that seating is limited.',
  },
  {
    question: 'Is there a subscription option?',
    answer:
      `Yes. Alongside paying ${price.online} per class, you can subscribe for ${price.monthly}/month for ongoing weekly access to Sk8 Skool for All Ages without booking each date individually.`,
  },
];

interface Sk8SkoolAllAgesContentProps {
  /**
   * Hub this page was entered from. All Ages is listed on both the Adults and
   * the Kids Space Sk8 Skool hubs, so a single hardcoded back link is always
   * wrong for one of them - each space renders this content at its own route
   * and passes its own hub here.
   */
  backHref: string;
}

export default async function Sk8SkoolAllAgesContent({ backHref }: Sk8SkoolAllAgesContentProps) {
  const [price, ages, slot, heroSlot] = await Promise.all([
    sessionPrices('sk8-skool-all-ages'),
    sessionAges('sk8-skool-all-ages'),
    sessionSlot('sk8-skool-all-ages', { day: 'Saturday', venue: 'The Ladywell Centre, Dressington Avenue, London, SE4 1JF', time: '2:00–3:00 PM' }, { zeros: true }),
    sessionSlot('sk8-skool-all-ages', { day: 'Saturday', venue: 'The Ladywell Centre, Dressington Avenue, London, SE4 1JF', time: '2:00 – 3:00 PM' }, { zeros: true, spaced: true }),
  ]);
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="max-w-[880px] mx-auto px-5 pt-10 pb-8 sm:pt-14 sm:pb-10">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1.5 text-sm font-[700] text-blue no-underline mb-6 hover:opacity-80 transition-opacity"
          >
            ← Sk8 Skool
          </Link>

          <p className="text-[11px] font-[800] uppercase tracking-[0.18em] text-red mb-3">
            Weekly Session · All Ages {ages}
          </p>
          <h1
            className="font-[900] text-black leading-[1.08] mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            Sk8 Skool<br />
            <span className="text-blue">for All Ages.</span>
          </h1>
          <p
            className="text-mid leading-[1.8] max-w-[560px]"
            style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1rem)' }}
          >
            A progressive roller skating programme in Lewisham, south-east London, open to all
            ages — the same coached structure
            as Sk8 Skool for Kidz, but with a broader age range so children and adults can
            learn and skate together, every Saturday.
          </p>
        </section>

        {/* SCHEDULE BANNER */}
        <section className="max-w-[880px] mx-auto px-5 mb-6">
          <div
            className="relative overflow-hidden rounded-[20px] bg-blue-dark py-10 px-6 flex flex-col items-center justify-center text-center"
            style={{ boxShadow: 'var(--shadow-blue)' }}
          >
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(-45deg, #fff 0, #fff 2px, transparent 2px, transparent 18px)',
              }}
            />
            <Icon icon="mdi:clock-outline" width={40} className="text-white/85 mb-3 relative" />
            <p className="relative text-white font-[900] text-xl sm:text-2xl tracking-[0.02em] leading-tight">
              Every {heroSlot.day}
            </p>
            <p className="relative text-white/90 font-[800] text-lg sm:text-xl mt-1">
              {heroSlot.time}
            </p>
          </div>
        </section>

        {/* INFO CHIPS */}
        <section className="max-w-[880px] mx-auto px-5 pb-10">
          <div className="flex flex-wrap gap-3">
            {chips(ages, slot.time, slot.venue).map(({ icon, label }) => (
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

        {/* BOOKING */}
        <section className="max-w-[880px] mx-auto px-5 pb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <p className="text-[11px] font-[800] uppercase tracking-[0.15em] text-muted whitespace-nowrap">
              🎟 Choose your booking
            </p>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            {/* Pay As You Go */}
            <div
              className="rounded-[20px] bg-card border border-border p-6 sm:p-8 flex flex-col"
              style={{ boxShadow: 'var(--shadow-sm)' }}
            >
              <Icon icon="mdi:ticket-outline" width={36} className="text-blue mb-4" />
              <h2 className="text-[1.25rem] font-[900] text-black leading-[1.15] mb-1">
                Pay As You Go
              </h2>
              <p className="text-2xl font-[900] text-red mb-3">{price.online} / hour</p>
              <p className="text-sm text-mid leading-[1.7] mb-6 flex-1">
                Single class, book week to week. No commitment.
              </p>
              <a
                href={LINKS.kidzSaturdaySkate}
                target="_blank"
                rel="noopener"
                className="inline-block bg-blue text-warm-white text-sm font-[800] px-6 py-3 rounded-full no-underline text-center transition-opacity hover:opacity-90 self-start"
                style={{ boxShadow: 'var(--shadow-blue)' }}
              >
                Book now &rsaquo;
              </a>
            </div>

            {/* Sk8 Skool Subscription */}
            <div
              className="rounded-[20px] bg-blue p-6 sm:p-8 flex flex-col"
              style={{ boxShadow: 'var(--shadow-blue)' }}
            >
              <Icon icon="mdi:star-circle" width={36} className="text-white/80 mb-4" />
              <h2 className="text-[1.25rem] font-[900] text-white leading-[1.15] mb-1">
                Sk8 Skool Subscription
              </h2>
              <p className="text-2xl font-[900] text-white mb-3">{price.monthly}/mo</p>
              <p className="text-sm text-white/80 leading-[1.7] mb-6 flex-1">
                Unlimited Saturdays for the month. Cancel anytime.
              </p>
              <a
                href={`${LINKS.kidzSaturdaySkate}#subscribe`}
                target="_blank"
                rel="noopener"
                className="inline-block bg-white text-blue text-sm font-[800] px-6 py-3 rounded-full no-underline text-center transition-opacity hover:opacity-90 self-start"
              >
                Subscribe &rsaquo;
              </a>
            </div>

          </div>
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
          <Sk8SkoolClassReviewsCarousel />
        </section>

        {/* FAQ */}
        <section className="max-w-[880px] mx-auto px-5 pb-8">
          <p className="text-[11px] font-[800] uppercase tracking-[0.18em] text-red mb-4">
            FAQ
          </p>
          <FaqAccordion items={faqs(price)} />
        </section>

        {/* PLAN YOUR ROUTE */}
        <section className="max-w-[880px] mx-auto px-5 pb-14">
          <p className="text-[11px] font-[800] uppercase tracking-[0.18em] text-red mb-4">
            Plan Your Route
          </p>
          <RouteInfo {...LADYWELL_ROUTE} />
        </section>

      </main>

      <Footer />
    </>
  );
}
