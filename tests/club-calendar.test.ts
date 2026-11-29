import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fixtures } from '../content/fixtures.ts';
import { clubhouse } from '../content/season.ts';
import { clubhouseLabel, fixtureDateTime, fixtureFallback, registrationLabel, upcomingFixtures } from '../lib/club-calendar.ts';

function atClubTime(value: string) {
  const [date, kickoff] = value.split('T');
  return new Date(fixtureDateTime({ ...fixtures[0], date, kickoff }));
}

const next = (value: string) => upcomingFixtures(atClubTime(value))[0]?.id;

test('next fixture is chronological, excludes kick-offs that have started and skips postponements', () => {
  assert.equal(next('2027-02-12T12:00'), '2027-02-13-women-div2-saltwater-city');
  assert.equal(next('2027-02-13T13:00'), '2027-02-13-div1-men-bridgeview-athletic');
  assert.equal(next('2027-02-13T14:00'), '2027-02-13-div1-men-bridgeview-athletic');
  assert.equal(next('2027-03-13T11:00'), '2027-03-13-women-div2-ironbark-united');
  assert.equal(next('2027-03-20T16:00'), undefined);
  assert.equal(fixtureFallback(), 'Season 2027 kicks off Saturday 6 March.');
});

test('clubhouse observes same-day boundaries and the inclusive season dates', () => {
  const label = (date: string) => clubhouseLabel(atClubTime(date));
  assert.equal(label('2027-01-22T19:00'), 'Off-season: the clubhouse reopens Saturday 23 January 2027');
  assert.equal(label('2027-08-30T17:00'), 'Off-season: the clubhouse is closed');
  const openDay = clubhouse.hours.findIndex(day => day.opens);
  if (openDay === -1) {
    assert.equal(label('2027-01-25T10:00'), 'Closed · see next season’s hours when announced');
    return;
  }
  const { opens, closes } = clubhouse.hours[openDay];
  const date = `2027-01-${25 + openDay}`;
  assert.equal(label(`${date}T${opens}`), `Open now until ${closes}`);
  assert.doesNotMatch(label(`${date}T${closes}`), /^Open now/);
  const sunday = clubhouse.hours[6];
  if (sunday.opens) assert.equal(label(`2027-08-29T${sunday.opens}`), `Open now until ${sunday.closes}`);
  assert.equal(label(`2027-08-29T${sunday.closes ?? '17:00'}`), 'Closed · see next season’s hours when announced');
});

test('event timestamps use the offset at the kickoff, including clock changes', () => {
  const at = (date: string, kickoff: string, timeZone = 'America/New_York') =>
    fixtureDateTime({ ...fixtures[0], date, kickoff }, timeZone);
  assert.equal(at('2027-03-14', '18:00'), '2027-03-14T18:00:00-04:00');
  assert.equal(at('2027-03-14', '02:30'), '2027-03-14T03:30:00-04:00');
  assert.equal(at('2027-11-07', '01:30'), '2027-11-07T01:30:00-04:00');
  assert.equal(at('2027-01-23', '07:30', 'Australia/Brisbane'), '2027-01-23T07:30:00+10:00');
  assert.equal(at('2027-01-23', '07:30', 'Pacific/Honolulu'), '2027-01-23T07:30:00-10:00');
  assert.equal(at('2027-01-23', '07:30', 'Asia/Kathmandu'), '2027-01-23T07:30:00+05:45');
});

test('registration labels change at club-local midnight', () => {
  const label = (date: string) => registrationLabel(atClubTime(date));
  assert.equal(label('2026-10-31T23:59'), 'Registrations open 1 Nov');
  assert.equal(label('2026-12-31T23:59'), 'Registrations open · early-bird until 31 Dec');
  assert.equal(label('2027-01-01T00:00'), 'Registrations open');
  assert.equal(label('2027-02-28T23:59'), 'Registrations open');
  assert.equal(label('2027-03-01T00:00'), 'Registrations closed · join a waitlist');
});
