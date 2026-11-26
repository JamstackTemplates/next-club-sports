import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clubhouseLabel, fixtureFallback, registrationLabel, upcomingFixtures } from '../lib/club-calendar.ts';

const brisbane = (value: string) => new Date(`${value}:00+10:00`);
const next = (value: string) => upcomingFixtures(brisbane(value))[0]?.id;

test('next fixture is chronological, excludes kick-offs that have started and skips postponements', () => {
  assert.equal(next('2027-02-12T12:00'), '2027-02-13-women-div2-saltwater-city');
  assert.equal(next('2027-02-13T13:00'), '2027-02-13-div1-men-bridgeview-athletic');
  assert.equal(next('2027-02-13T14:00'), '2027-02-13-div1-men-bridgeview-athletic');
  assert.equal(next('2027-03-13T11:00'), '2027-03-13-women-div2-ironbark-united');
  assert.equal(next('2027-03-20T16:00'), undefined);
  assert.equal(fixtureFallback(), 'Season 2027 kicks off Saturday 6 March.');
});

test('clubhouse observes same-day boundaries and the inclusive Brisbane season dates', () => {
  const label = (date: string) => clubhouseLabel(brisbane(date));
  assert.equal(label('2027-01-22T19:00'), 'Off-season: the clubhouse reopens Saturday 23 January 2027');
  assert.equal(label('2027-01-23T07:29'), 'Closed · opens Sat 07:30');
  assert.equal(label('2027-01-23T07:30'), 'Open now until 18:00');
  assert.equal(label('2027-01-23T17:59'), 'Open now until 18:00');
  assert.equal(label('2027-01-23T18:00'), 'Closed · opens Sun 08:00');
  assert.equal(label('2027-01-25T17:00'), 'Closed · opens Tue 16:30');
  assert.equal(label('2027-08-29T13:00'), 'Closed · see next season’s hours when announced');
  assert.equal(label('2027-08-30T17:00'), 'Off-season: the clubhouse is closed');
  assert.equal(clubhouseLabel(new Date('2027-01-23T08:15:00+11:00')), 'Closed · opens Sat 07:30');
});

test('registration labels change at Brisbane midnight', () => {
  const label = (date: string) => registrationLabel(brisbane(date));
  assert.equal(label('2026-10-31T23:59'), 'Registrations open 1 Nov');
  assert.equal(label('2026-12-31T23:59'), 'Registrations open · early-bird until 31 Dec');
  assert.equal(label('2027-01-01T00:00'), 'Registrations open');
  assert.equal(label('2027-02-28T23:59'), 'Registrations open');
  assert.equal(label('2027-03-01T00:00'), 'Registrations closed · join a waitlist');
});
