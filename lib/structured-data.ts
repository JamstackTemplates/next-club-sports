import { business } from '../content/business.ts';
import { club, ground } from '../content/club.ts';
import { clubhouse } from '../content/season.ts';
import { teams } from '../content/teams.ts';
import { fixtureDateTime, upcomingFixtures } from './club-calendar.ts';
import { absoluteUrl } from './paths.ts';

function clubAddress() {
  return {
    '@type': 'PostalAddress',
    streetAddress: ground.name,
    addressLocality: ground.locality,
    addressRegion: ground.region,
    postalCode: ground.postcode,
    addressCountry: ground.country,
  };
}

export function businessStructuredData() {
  return {
    '@context': 'https://schema.org', '@type': 'SportsClub',
    '@id': absoluteUrl('/#club'),
    url: absoluteUrl('/'),
    name: business.name, description: business.introduction,
    foundingDate: String(club.founded),
    email: business.email, telephone: business.internationalPhone,
    address: clubAddress(),
    geo: { '@type': 'GeoCoordinates', latitude: ground.latitude, longitude: ground.longitude },
    openingHoursSpecification: clubhouse.hours.flatMap(day => day.opens && day.closes ? [{
      '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day.day}`,
      opens: day.opens, closes: day.closes, validFrom: clubhouse.opens, validThrough: clubhouse.closes,
    }] : []),
  };
}

export function fixturesStructuredData(now: Date) {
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
        location: { '@type': 'Place', name: fixture.ground, ...(home ? { address: clubAddress() } : {}) },
        homeTeam: home ? rovers : opponent, awayTeam: home ? opponent : rovers,
      };
    }),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
