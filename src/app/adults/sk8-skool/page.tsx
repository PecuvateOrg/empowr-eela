import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SkateSchoolMasterclassCard from '@/components/SkateSchoolMasterclassCard';
import ProgrammeCard from '@/components/ProgrammeCard';
import type { Programme } from '@/lib/types';
import { formatPence } from '@/lib/offerings';
import { courseBlocks, getLiveSessions, sessionAges, monthYear, dayMonth, yearOf } from '@/lib/live-sessions';

// Card copy reads Members' live dates, prices and ages (same literal as LIVE_REVALIDATE).
export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Sk8 Skool — Adults',
  description:
    'Sk8 Skool with Empowr CIC — Beginners Foundation, Prep to Street Skate, Synkron8, and Sk8 Skool for All Ages. Learn at your pace and build confidence, all in one place.',
};

const pillars = [
  { icon: 'mdi:school',        label: 'Beginners to advanced' },
  { icon: 'mdi:account-group', label: 'Community led' },
  { icon: 'mdi:shield-check',  label: 'Trusted by thousands' },
];

type CardFacts = { bfIntake: string; p2sFrom: string; allAges: string };

const offerings = ({ bfIntake, p2sFrom, allAges }: CardFacts): Programme[] => [
  {
    id: 'beginners-foundations',
    tag: 'Course',
    tagColor: 'text-blue',
    title: 'Beginners Foundation',
    icon: <Icon icon="mdi:seed-outline" width={36} height={36} className="text-blue" />,
    bullets: ['From first steps on skates', 'Progressive, coach-led course', bfIntake],
    bookingUrl: '/adults/sk8-skool/beginners-foundations',
    buttonLabel: 'View details',
  },
  {
    id: 'prep-to-street-skate',
    tag: 'Outdoor course',
    tagColor: 'text-blue',
    title: 'Prep to Street Skate',
    icon: <Icon icon="mdi:road-variant" width={36} height={36} className="text-blue" />,
    bullets: ['Two outdoor levels in the park', 'Gets you ready for street skating', p2sFrom],
    bookingUrl: '/adults/sk8-skool/prep-to-street-skate',
    buttonLabel: 'View details',
  },
  {
    id: 'synkron8',
    tag: 'Every Monday',
    tagColor: 'text-blue-dark',
    title: 'Synkron8',
    icon: <Icon icon="mdi:music-note" width={36} height={36} className="text-blue-dark" />,
    bullets: ['Build balance & confidence', 'Learn routines and line dances', 'For beginners and improvers'],
    bookingUrl: '/adults/sk8-skool/synkron8',
    buttonLabel: 'View details',
  },
  {
    id: 'all-ages',
    tag: 'Every Saturday',
    tagColor: 'text-blue-light',
    title: 'Sk8 Skool for All Ages',
    icon: <Icon icon="mdi:human-male-female-child" width={36} height={36} className="text-blue-light" />,
    bullets: [`Open to all ages from ${allAges}`, 'Same coached structure as Sk8 Skool for Kidz', 'For beginners'],
    bookingUrl: '/adults/sk8-skool/all-ages',
    buttonLabel: 'View details',
  },
];

export default async function Sk8SkoolPage() {
  const [bf, p2s, allAges, live] = await Promise.all([
    courseBlocks('beginners-foundation'),
    courseBlocks('prep-to-street-skate'),
    sessionAges('sk8-skool-all-ages'),
    getLiveSessions(),
  ]);
  // Next block not yet started; a block under way can still be joined, but
  // the card advertises the next intake.
  const nextBf = bf.find((b) => Date.parse(b.startsAt) > Date.now());
  const facts: CardFacts = {
    bfIntake: nextBf ? `Indoors, next intake ${monthYear(nextBf.startsAt)}` : 'Indoors, new dates coming soon',
    p2sFrom: p2s.length ? `Summer ${yearOf(p2s[0].startsAt)} blocks, from ${dayMonth(p2s[0].startsAt)}` : 'Summer blocks, dates coming soon',
    allAges,
  };
  // The paid drop-in stays off EELA while it is inactive in Members, or
  // when there are no upcoming dates a visitor can book.
  const adult = live.find((session) => session.slug === 'sk8-skool-for-adults'
    && session.bookable
    && session.dates.some((date) => date.bookable && Date.parse(date.starts_at) > Date.now()));
  const cards = offerings(facts);
  if (adult) {
    cards.unshift({
      id: adult.slug,
      tag: 'Thursday drop-in · Ages 15+',
      tagColor: 'text-blue',
      title: adult.title,
      icon: <Icon icon="mdi:roller-skate" width={36} height={36} className="text-blue" />,
      bullets: [
        'Small-group coaching tailored to your ability',
        'Free quad skate hire with online bookings, subject to availability',
        ...(adult.price_pence === null ? [] : [`${formatPence(adult.price_pence)} per session`]),
      ],
      bookingUrl: '/adults/sk8-skool/for-adults',
      buttonLabel: 'View details',
    });
  }
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="max-w-[880px] mx-auto px-5 pt-10 pb-8 sm:pt-14 sm:pb-10">
          <Link
            href="/adults"
            className="inline-flex items-center gap-1.5 text-sm font-[700] text-blue no-underline mb-6 hover:opacity-80 transition-opacity"
          >
            ← Adults
          </Link>

          <p className="text-[11px] font-[800] uppercase tracking-[0.18em] text-red mb-3">
            Learn · Ages 5+/15+
          </p>
          <h1
            className="font-[900] text-black leading-[1.08] mb-4"
            style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}
          >
            Sk8 Skool.
          </h1>
          <p
            className="text-mid leading-[1.8] max-w-[600px]"
            style={{ fontSize: 'clamp(0.9rem, 1.8vw, 1rem)' }}
          >
            Learn at your pace and build skills and confidence, whatever stage you&apos;re at.
            Choose a coach-led course from your first steps, a weekly roller-dance class, or
            an all-ages session you can attend together as a family.
          </p>
        </section>

        {/* PILLARS */}
        <div className="border-y border-border bg-blue-pale/60 py-4 px-5 mb-10">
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

        {/* OFFERINGS */}
        <section className="max-w-[880px] mx-auto px-5 pb-14">
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <p className="text-[11px] font-[800] uppercase tracking-[0.15em] text-muted whitespace-nowrap">
              🛼 Choose your session
            </p>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="flex flex-col gap-4 max-w-[660px] mx-auto">
            {cards.map((offering) => (
              <ProgrammeCard key={offering.id} {...offering} />
            ))}
            <SkateSchoolMasterclassCard />
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
