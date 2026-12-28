import { Icon } from '@iconify/react';
import ProgrammeCard from '@/components/ProgrammeCard';
import { getLiveSessions } from '@/lib/live-sessions';
const dateLabel = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/London',
});

export default async function SkateSchoolMasterclassCard() {
  const now = Date.now();
  const offering = (await getLiveSessions()).find((session) =>
    ['sk8-skool-masterclass', 'skate-school-masterclass'].includes(session.slug) &&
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
      bookingUrl="/adults/sk8-skool/masterclass"
      buttonLabel="View details"
    />
  );
}
