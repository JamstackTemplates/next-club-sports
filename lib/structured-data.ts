import { business, isDemoClub } from '../content/business.ts';
import { club, ground } from '../content/club.ts';
import { clubhouse, hasClubhouseHours } from '../content/season.ts';
import { teams } from '../content/teams.ts';
import { fixtureDateTime, upcomingFixtures } from './club-calendar.ts';
import { absoluteUrl } from './paths.ts';

function clubAddress() {
  if (!ground.townLine && !ground.streetAddress && !ground.country) return undefined;
  return {
    '@type': 'PostalAddress',
    ...(ground.streetAddress && { streetAddress: ground.streetAddress }),
    ...(ground.locality && { addressLocality: ground.locality }),
    ...(ground.region && { addressRegion: ground.region }),
    ...(ground.postcode && { postalCode: ground.postcode }),
    ...(ground.country && { addressCountry: ground.country }),
  };
}

export function businessStructuredData() {
  const address = clubAddress();
  return {
    '@context': 'https://schema.org', '@type': 'SportsClub',
    '@id': absoluteUrl('/#club'),
    url: absoluteUrl('/'),
    name: business.name, description: business.description, email: business.email,
    ...(isDemoClub ? { foundingDate: String(club.founded) } : {}),
    ...(business.telephone && { telephone: business.telephone }),
    ...(address && { address }),
    ...(ground.demo && { geo: { '@type': 'GeoCoordinates', latitude: ground.demo.latitude, longitude: ground.demo.longitude } }),
    ...(hasClubhouseHours && {
      openingHoursSpecification: clubhouse.hours.flatMap(day => day.opens && day.closes ? [{
        '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day.day}`,
        opens: day.opens, closes: day.closes, validFrom: clubhouse.opens, validThrough: clubhouse.closes,
      }] : []),
    }),
  };
}

export function fixturesStructuredData(now: Date) {
  const address = clubAddress();
  return {
    '@context': 'https://schema.org',
    '@graph': upcomingFixtures(now).map(fixture => {
      const team = teams.find(entry => entry.id === fixture.teamId)!;
      const rovers = { '@type': 'SportsTeam', name: `${business.wordmark} ${team.name}` };
      const opponent = { '@type': 'SportsTeam', name: fixture.opponent };
      const home = fixture.venue === 'home';
      const url = absoluteUrl(`/fixtures/#${fixture.id}`);
      return {
        '@type': 'SportsEvent', '@id': url, url,
        name: `${rovers.name} v ${opponent.name}`, startDate: fixtureDateTime(fixture),
        eventStatus: 'https://schema.org/EventScheduled',
        location: { '@type': 'Place', name: fixture.ground, ...(home && address && { address }) },
        homeTeam: home ? rovers : opponent, awayTeam: home ? opponent : rovers,
      };
    }),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
