import { fixtures, type Fixture } from '../content/fixtures.ts';
import { clubhouse, discounts, keyDates, season } from '../content/season.ts';
import { site } from './site.ts';

export const clubTimeZone = site.timeZone || 'UTC';
const clockFor = (timeZone: string) => new Intl.DateTimeFormat('sv-SE', {
  timeZone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
});
const localClock = clockFor(clubTimeZone);

export function clubTime(now: Date) {
  const [date, time] = localClock.format(now).split(' ');
  return { date, time };
}

export function calendarDate(date: string, options: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }) {
  return new Intl.DateTimeFormat('en-AU', { ...options, timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
}

export function fixtureTimestamp(fixture: Fixture) {
  return `${fixture.date}T${fixture.kickoff}`;
}

export function sortFixtures(entries: readonly Fixture[]) {
  return [...entries].sort((a, b) => fixtureTimestamp(a).localeCompare(fixtureTimestamp(b)));
}

const scheduledFixtures = sortFixtures(fixtures).filter(fixture => fixture.status === 'scheduled');
export function upcomingFixtures(now: Date, entries = scheduledFixtures) {
  const { date, time } = clubTime(now);
  const cutoff = `${date}T${time}`;
  return entries.filter(fixture => fixture.status === 'scheduled' && fixtureTimestamp(fixture) > cutoff);
}

export function fixtureDateTime(fixture: Fixture, timeZone = clubTimeZone) {
  const clock = timeZone === clubTimeZone ? localClock : clockFor(timeZone);
  const localTimestamp = (instant: number) => clock.format(instant).replace(' ', 'T');
  const offsetAt = (instant: number) => Date.parse(`${localTimestamp(instant)}:00Z`) - instant;
  const timestamp = fixtureTimestamp(fixture);
  const guess = Date.parse(`${timestamp}:00Z`);
  const day = 86_400_000;
  const before = guess - offsetAt(guess - day);
  const after = guess - offsetAt(guess + day);
  // On a clock change, use the first occurrence of a repeated time and move skipped times forward.
  const instant = [before, after].find(candidate => localTimestamp(candidate) === timestamp)
    ?? Math.max(before, after);
  const offset = offsetAt(instant) / 60_000;
  const hours = String(Math.floor(Math.abs(offset) / 60)).padStart(2, '0');
  const minutes = String(Math.abs(offset) % 60).padStart(2, '0');
  return `${localTimestamp(instant)}:00${offset < 0 ? '-' : '+'}${hours}:${minutes}`;
}

export function fixtureFallback() {
  return `${season.name} kicks off ${calendarDate(season.kickoff)}.`;
}

const keyDate = (id: string) => keyDates.find(entry => entry.id === id)!;
export const earlyBirdDeadline = keyDate(discounts.earlyBird.until).date;

export function registrationState(now: Date) {
  const date = clubTime(now).date;
  if (date < keyDate('rego-opens').date) return 'upcoming';
  if (date > keyDate('rego-closes').date) return 'closed';
  return date <= earlyBirdDeadline ? 'early-bird' : 'open';
}

export function registrationLabel(now: Date) {
  switch (registrationState(now)) {
    case 'upcoming': return `Registrations open ${calendarDate(keyDate('rego-opens').date, { day: 'numeric', month: 'short' })}`;
    case 'early-bird': return `Registrations open · early-bird until ${calendarDate(earlyBirdDeadline, { day: 'numeric', month: 'short' })}`;
    case 'open': return 'Registrations open';
    case 'closed': return 'Registrations closed · join a waitlist';
  }
}

export function clubhouseLabel(now: Date) {
  const { date, time } = clubTime(now);
  if (date < clubhouse.opens) {
    return `Off-season: the clubhouse reopens ${calendarDate(clubhouse.opens, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(',', '')}`;
  }
  if (date > clubhouse.closes) return 'Off-season: the clubhouse is closed';
  const nextDate = new Date(`${date}T12:00:00Z`);
  for (let offset = 0; offset < 7; offset++) {
    const day = nextDate.toISOString().slice(0, 10);
    if (day > clubhouse.closes) break;
    const weekday = calendarDate(day, { weekday: 'long' });
    const hours = clubhouse.hours.find(entry => entry.day === weekday);
    if (hours?.opens && hours.closes) {
      if (!offset && time >= hours.opens && time < hours.closes) return `Open now until ${hours.closes}`;
      if (offset || time < hours.opens) return `Closed · opens ${weekday.slice(0, 3)} ${hours.opens}`;
    }
    nextDate.setUTCDate(nextDate.getUTCDate() + 1);
  }
  return 'Closed · see next season’s hours when announced';
}

const aud = new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD', maximumFractionDigits: 0 });
export const price = (amount: number) => aud.format(amount);
