import { Icon } from '@iconify/react';
import ProgrammeCard from '@/components/ProgrammeCard';
import { LINKS } from '@/lib/links';
import { getLiveSessions } from '@/lib/live-sessions';
const dateLabel = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/London',
});

export default async function SkateSchoolMasterclassCard() {
  const now = Date.now();
  const offering = (await getLiveSessions()).find((session) =>
    session.slug === 'skate-school-masterclass' &&
    session.bookable,
  );
  const next = offering?.dates
    .filter((date) => date.bookable && Date.parse(date.starts_at) > now)
    .sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at))[0];
  if (!next) return null;

  return (
    <ProgrammeCard
      tag="One-off masterclass"
      tagColor="text-blue"
      title="Sk8 Skool Masterclass"
      icon={<Icon icon="mdi:roller-skate" width={36} height={36} className="text-blue" />}
      bullets={[
        'One focused roller skating skill per session',
        next.label ? `Theme: ${next.label}` : 'See the next theme and level on the booking page',
        `Next masterclass: ${dateLabel.format(new Date(next.starts_at))}`,
      ]}
      bookingUrl={LINKS.skateSchoolMasterclass}
      buttonLabel="See dates & book"
    />
  );
}
