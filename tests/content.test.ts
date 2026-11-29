import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clubContent, validateClub } from '../content/validate.ts';
import { fixtureDateTime } from '../lib/club-calendar.ts';
import type { Fixture } from '../content/fixtures.ts';
import { businessStructuredData, fixturesStructuredData, jsonLd } from '../lib/structured-data.ts';

test('club content validates before the static build', () => validateClub());

test('duplicate IDs identify the owning collection and row', () => {
  for (const key of ['divisions', 'teams', 'fixtures', 'fees', 'keyDates', 'honours', 'sponsors', 'packages'] as const) {
    const first = clubContent[key][0];
    assert.throws(() => validateClub({ ...clubContent, [key]: [first, first, ...clubContent[key].slice(1)] }),
      { message: `${key}.${first.id}: duplicate ID` });
  }
});

test('team changes identify missing divisions, age bands, availability, shirt numbers and training', () => {
  const [team, second, ...rest] = clubContent.teams;
  const check = (patch: Partial<typeof team>, message: RegExp) =>
    assert.throws(() => validateClub({ ...clubContent, teams: [{ ...team, ...patch }, second, ...rest] }), message);
  check({ divisionId: 'missing' }, /^Error: teams\.tadpoles-u7: unknown divisionId/);
  check({ ageBand: 'adults' }, /^Error: teams\.tadpoles-u7: ageBand/);
  check({ shirtNumber: 100 }, /^Error: teams\.tadpoles-u7: shirtNumber/);
  check({ spots: 'maybe' as 'open' }, /^Error: teams\.tadpoles-u7: spots/);
  check({ training: [{ day: 'Tue', start: '20:00', end: '01:00' }] }, /^Error: teams\.tadpoles-u7\.training\.Tue: use same-day/);
  assert.throws(() => validateClub({ ...clubContent, teams: [team, { ...second, shirtNumber: team.shirtNumber }, ...rest] }),
    { message: 'teams.kookaburras-u9: shirtNumber is already used by tadpoles-u7' });
  validateClub({ ...clubContent, teams: clubContent.teams.map(entry => entry.id === 'u15-boys' ? { ...entry, spots: 'waitlist' } : entry) });
});

test('fixtures name errors in dates, stable IDs, references, results, and social teams', () => {
  const [fixture, ...rest] = clubContent.fixtures;
  const check = (patch: Partial<Fixture>, message: string) => {
    const changed = { ...fixture, ...patch };
    assert.throws(() => validateClub({ ...clubContent, fixtures: [changed, ...rest] }),
      { message: `fixtures.${changed.id}: ${message}` });
  };
  check({ date: '2027-02-29' }, 'date must be a real YYYY-MM-DD calendar date');
  check({ id: 'wrong' }, 'ID must match the date, teamId and opponent slug');
  check({ teamId: 'missing' }, 'unknown teamId "missing"');
  check({ status: 'played' }, 'played fixtures require a result with whole scores from 0 to 99');
  check({ status: 'played', result: { rovers: 2, opponent: 100 } }, 'played fixtures require a result with whole scores from 0 to 99');
  check({ status: 'postponed', result: { rovers: 2, opponent: 1 } }, 'only played fixtures can have a result');
  check({ teamId: 'tadpoles-u7', id: '2027-02-13-tadpoles-u7-bridgeview-athletic', status: 'played', result: { rovers: 2, opponent: 1 } }, 'Mini Rovers never record results');
  check({ teamId: 'walking-50', id: '2027-02-13-walking-50-bridgeview-athletic' }, 'Walking Football has no fixtures');
  validateClub({ ...clubContent, fixtures: [{ ...fixture, status: 'played', result: { rovers: 2, opponent: 1 } }, ...rest] });
});

test('season dates and hours fail with a date or weekday to fix', () => {
  const [first, second, ...rest] = clubContent.keyDates;
  assert.throws(() => validateClub({ ...clubContent, keyDates: [second, first, ...rest] }), /keyDates\.rego-opens: dates must be real and in ascending order/);
  assert.throws(() => validateClub({ ...clubContent, keyDates: [{ ...first, date: '2026-11-31' }, second, ...rest] }), /keyDates\.rego-opens: dates must be real/);
  assert.throws(() => validateClub({ ...clubContent, clubhouse: { ...clubContent.clubhouse, closes: clubContent.clubhouse.opens } }), /clubhouse\.opens\/closes: use real dates with opens before closes/);
  assert.throws(() => validateClub({ ...clubContent, clubhouse: { ...clubContent.clubhouse, hours: clubContent.clubhouse.hours.map(entry => entry.day === 'Saturday' ? { ...entry, opens: '08:00', closes: '07:00' } : entry) } }), /hours: Saturday needs HH:MM opening before closing/);
  assert.throws(() => validateClub({ ...clubContent, season: { ...clubContent.season, kickoff: '2027-03-07' } }), /season\.kickoff: must match the earliest Round 1 fixture/);
});

test('fees and sponsors identify invalid prices, references and years', () => {
  const [fee, ...fees] = clubContent.fees;
  const [sponsor, ...sponsors] = clubContent.sponsors;
  for (const priceAud of [0, 1001, 149.5]) {
    assert.throws(() => validateClub({ ...clubContent, fees: [{ ...fee, priceAud }, ...fees] }), /fees\.mini-u7: priceAud/);
  }
  assert.throws(() => validateClub({ ...clubContent, fees: [{ ...fee, divisions: ['missing'] }, ...fees] }), /fees\.mini-u7: unknown division "missing"/);
  assert.throws(() => validateClub({ ...clubContent, sponsors: [{ ...sponsor, supports: 'missing' }, ...sponsors] }), /sponsors\.tidewater-bakehouse: unknown supported team "missing"/);
  assert.throws(() => validateClub({ ...clubContent, sponsors: [{ ...sponsor, since: 2027 }, ...sponsors] }, 2026), /sponsors\.tidewater-bakehouse: since must be a year/);
});

test('SportsClub and upcoming SportsEvent derive from club content and local time', () => {
  const club = businessStructuredData();
  assert.equal(club['@type'], 'SportsClub');
  assert.equal(club.email, clubContent.business.email);
  assert.equal(club.name, clubContent.business.name);
  assert.equal(club.description, clubContent.business.description);
  assert.equal(club.telephone, clubContent.business.telephone || undefined);
  assert.equal(club.address?.streetAddress, clubContent.ground.streetAddress || undefined);
  assert.equal(club.geo?.latitude, clubContent.ground.demo?.latitude);
  const openDays = clubContent.clubhouse.hours.filter(day => day.opens);
  assert.deepEqual(club.openingHoursSpecification?.map(entry => [entry.opens, entry.closes]), openDays.length ? openDays.map(day => [day.opens, day.closes]) : undefined);
  if (openDays.length) assert.equal(club.openingHoursSpecification?.[0].validFrom, clubContent.clubhouse.opens);
  const match = clubContent.fixtures.find(fixture => fixture.id === '2027-02-13-div1-men-bridgeview-athletic')!;
  const localCutoff = fixtureDateTime({ ...match, kickoff: '13:30' });
  const events = fixturesStructuredData(new Date(localCutoff))['@graph'];
  assert.equal(events[0]['@type'], 'SportsEvent');
  assert.equal(events[0].awayTeam.name, 'Bridgeview Athletic');
  assert.equal(events[0].startDate, fixtureDateTime(match));
  assert.equal(events.some(event => event.location.name === 'Hillcrest Courts'), false);
  assert.ok(events.some(event => event.homeTeam.name === 'Saltwater City' && event.awayTeam.name.includes('U13 Girls')));
});

test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'));
  assert.deepEqual(JSON.parse(encoded), value);
});
