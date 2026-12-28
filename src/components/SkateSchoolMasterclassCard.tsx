import { Icon } from '@iconify/react';
import ProgrammeCard from '@/components/ProgrammeCard';
import { LINKS } from '@/lib/links';
import { getLiveSessions } from '@/lib/live-sessions';
import { formatPence } from '@/lib/offerings';

export default async function SkateSchoolMasterclassCard() {
  const now = Date.now();
  const offering = (await getLiveSessions()).find((session) =>
    session.slug === 'skate-school-masterclass' &&
    session.bookable &&
    session.dates.some((date) => date.bookable && Date.parse(date.starts_at) > now),
  );
  if (!offering) return null;

  return (
    <ProgrammeCard
      tag="One-off masterclass"
      tagColor="text-blue"
      title="Sk8 Skool Masterclass"
      icon={<Icon icon="mdi:roller-skate" width={36} height={36} className="text-blue" />}
      bullets={[
        'One focused roller skating skill per session',
        'See the next theme and level on the booking page',
        ...(offering.price_pence === null ? [] : [`${formatPence(offering.price_pence)} per session online`]),
      ]}
      bookingUrl={LINKS.skateSchoolMasterclass}
      buttonLabel="See dates & book"
    />
  );
}
