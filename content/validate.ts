import { business, headline, introduction } from './business.ts';
import { club, ground, honours } from './club.ts';
import { ageBands, divisions } from './divisions.ts';
import { fixtures, fixtureStatuses, fixtureVenues } from './fixtures.ts';
import { clubhouse, discounts, fees, keyDates, season } from './season.ts';
import { packages, sponsors, sponsorTiers } from './sponsors.ts';
import { genders, spotsOptions, teams, trainingDays } from './teams.ts';
import { validateHours } from '../lib/hours.ts';

export const clubContent = { business, club, ground, honours, divisions, teams, fixtures, clubhouse, keyDates, season, fees, discounts, sponsors, packages };
type ClubContent = typeof clubContent;

function requireContent(result: unknown, item: string, detail: string): asserts result {
  if (!result) throw new Error(`${item}: ${detail}`);
}

const validId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const clock = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const whole = (n: number, low: number, high: number) => Number.isInteger(n) && n >= low && n <= high;
const text = (value: unknown) => typeof value === 'string' && value.trim().length > 0;
const list = (entries: readonly unknown[]) => entries.length > 0 && entries.every(text);
const fixtureSlug = (value: string) => value.toLowerCase().normalize('NFKD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}

function index<T extends { id: string }>(name: string, entries: readonly T[]) {
  const items = new Map<string, T>();
  for (const entry of entries) {
    requireContent(text(entry.id) && validId.test(entry.id), `${name}.${entry.id}`, 'use a stable, URL-safe ID');
    requireContent(!items.has(entry.id), `${name}.${entry.id}`, 'duplicate ID');
    items.set(entry.id, entry);
  }
  return items;
}

export function validateClub(data: ClubContent = clubContent, year = new Date().getUTCFullYear()) {
  requireContent(text(data.business.name), 'business.name', 'required');
  requireContent(text(headline), 'business.headline', 'required');
  requireContent(text(introduction), 'business.introduction', 'required');
  requireContent(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.business.email), 'business.email', 'enter a valid public email');
  requireContent(!data.business.phone || (/^\+?[0-9(). -]{5,32}$/.test(data.business.phone) && data.business.phone.replace(/\D/g, '').length >= 5),
    'business.phone', 'enter a valid public telephone number');
  requireContent(!data.ground.country || /^[A-Z]{2}$/.test(data.ground.country), 'ground.country', 'use a two-letter country code');
  const geo = data.ground.demo;
  if (geo) {
    requireContent(Math.abs(geo.latitude) <= 90 && Math.abs(geo.longitude) <= 180, 'ground.geo', 'enter valid latitude and longitude');
  }
  requireContent(whole(data.club.founded, 1800, year), 'club.founded', 'enter a valid founding year');

  const divisionIndex = index('divisions', data.divisions);
  const teamIndex = index('teams', data.teams);
  index('fixtures', data.fixtures);
  const dateIndex = index('keyDates', data.keyDates);
  index('fees', data.fees);
  index('honours', data.honours);
  index('sponsors', data.sponsors);
  index('packages', data.packages);

  for (const division of data.divisions) {
    const item = `divisions.${division.id}`;
    requireContent([division.name, division.ages, division.format, division.blurb].every(text), item, 'name, ages, format and blurb are required');
    requireContent(whole(division.minAge, 0, 120) && (division.maxAge === null || whole(division.maxAge, division.minAge, 120)), item, 'invalid age range');
    requireContent(division.ageBands.length && division.ageBands.every(band => ageBands.includes(band)) && new Set(division.ageBands).size === division.ageBands.length, item, 'use valid, distinct age bands');
    requireContent(['football', 'netball'].includes(division.code), item, 'invalid sport code');
  }

  const numbers = new Map<number, string>();
  for (const team of data.teams) {
    const item = `teams.${team.id}`;
    const division = divisionIndex.get(team.divisionId);
    requireContent(division, item, `unknown divisionId "${team.divisionId}"`);
    requireContent(division.ageBands.includes(team.ageBand), item, `ageBand "${team.ageBand}" is unavailable in ${division.id}`);
    requireContent([team.name, team.ageGroup, team.coach, team.matchDay].every(text), item, 'name, age group, coach and match day are required');
    requireContent(genders.includes(team.gender), item, 'invalid gender');
    requireContent(spotsOptions.includes(team.spots), item, 'spots must be open, waitlist, full or trials');
    requireContent(whole(team.shirtNumber, 1, 99), item, 'shirtNumber must be a whole number from 1 to 99');
    requireContent(!numbers.has(team.shirtNumber), item, `shirtNumber is already used by ${numbers.get(team.shirtNumber)}`);
    numbers.set(team.shirtNumber, team.id);
    requireContent(team.training.length, item, 'enter at least one training session');
    for (const session of team.training) {
      requireContent(trainingDays.includes(session.day) && clock.test(session.start) && clock.test(session.end) && session.start < session.end,
        `${item}.training.${session.day}`, 'use same-day HH:MM times with start before end');
    }
  }

  for (const fixture of data.fixtures) {
    const item = `fixtures.${fixture.id}`;
    requireContent(validDate(fixture.date), item, 'date must be a real YYYY-MM-DD calendar date');
    requireContent(clock.test(fixture.kickoff), item, 'kickoff must be HH:MM');
    requireContent(/^(?:pre-season|[1-9]\d*)$/.test(fixture.round), item, 'round must be pre-season or a positive round number');
    requireContent(text(fixture.opponent) && text(fixture.ground), item, 'opponent and ground are required');
    const team = teamIndex.get(fixture.teamId);
    requireContent(team, item, `unknown teamId "${fixture.teamId}"`);
    requireContent(fixture.id === `${fixture.date}-${fixture.teamId}-${fixtureSlug(fixture.opponent)}`, item, 'ID must match the date, teamId and opponent slug');
    requireContent(fixtureVenues.includes(fixture.venue) && fixtureStatuses.includes(fixture.status), item, 'invalid venue or status');
    requireContent(fixture.note === undefined || text(fixture.note), item, 'note must contain text when provided');
    requireContent(team.divisionId !== 'walking', item, 'Walking Football has no fixtures');
    requireContent(team.divisionId !== 'mini-rovers' || fixture.result === undefined, item, 'Mini Rovers never record results');
    if (fixture.status === 'played') {
      requireContent(fixture.result && whole(fixture.result.rovers, 0, 99) && whole(fixture.result.opponent, 0, 99), item, 'played fixtures require a result with whole scores from 0 to 99');
    } else {
      requireContent(fixture.result === undefined, item, 'only played fixtures can have a result');
    }
  }

  let priorDate = '';
  for (const entry of data.keyDates) {
    const item = `keyDates.${entry.id}`;
    requireContent(validDate(entry.date) && entry.date >= priorDate, item, 'dates must be real and in ascending order');
    requireContent(text(entry.label) && text(entry.detail), item, 'label and detail are required');
    priorDate = entry.date;
  }
  const registrationOpens = dateIndex.get('rego-opens');
  const registrationCloses = dateIndex.get('rego-closes');
  const earlyBird = dateIndex.get(data.discounts.earlyBird.until);
  requireContent(registrationOpens && registrationCloses && earlyBird && registrationOpens.date <= earlyBird.date && earlyBird.date <= registrationCloses.date,
    'keyDates.registration', 'include rego-opens, the early-bird deadline and rego-closes in order');
  for (const field of ['earlyBird', 'sibling'] as const) {
    requireContent(whole(data.discounts[field].amount, 1, 1000), `discounts.${field}`, 'amount must be a positive whole AUD figure');
  }
  requireContent(text(data.discounts.fairGo.name) && text(data.discounts.fairGo.detail), 'discounts.fairGo', 'name and detail are required');

  requireContent(validDate(data.clubhouse.opens) && validDate(data.clubhouse.closes) && data.clubhouse.opens < data.clubhouse.closes,
    'clubhouse.opens/closes', 'use real dates with opens before closes');
  validateHours(data.clubhouse.hours);
  requireContent(text(data.season.name) && validDate(data.season.kickoff) && validDate(data.season.lastRound) && data.season.lastRound >= data.season.kickoff,
    'season', 'season name and valid kickoff and lastRound dates are required');
  const firstRound = data.fixtures.filter(f => f.round === '1').map(f => f.date).sort()[0];
  requireContent(data.season.kickoff === firstRound && dateIndex.get('kickoff')?.date === firstRound, 'season.kickoff', 'must match the earliest Round 1 fixture and keyDates.kickoff');

  for (const fee of data.fees) {
    const item = `fees.${fee.id}`;
    requireContent(text(fee.label) && text(fee.ages) && list(fee.includes), item, 'label, ages and inclusions are required');
    requireContent(whole(fee.priceAud, 1, 1000), item, 'priceAud must be a whole dollar amount from 1 to 1000');
    requireContent(fee.divisions.length, item, 'link at least one division');
    for (const id of fee.divisions) requireContent(divisionIndex.has(id), item, `unknown division "${id}"`);
  }
  for (const honour of data.honours) {
    requireContent(whole(honour.year, data.club.founded, year) && text(honour.title) && (honour.detail === undefined || text(honour.detail)), `honours.${honour.id}`, 'valid year and title are required');
  }
  for (const sponsor of data.sponsors) {
    const item = `sponsors.${sponsor.id}`;
    requireContent(text(sponsor.name) && text(sponsor.blurb) && sponsorTiers.includes(sponsor.tier), item, 'name, blurb and valid tier are required');
    requireContent(whole(sponsor.since, data.club.founded, year), item, 'since must be a year from the founding year through this year');
    requireContent(sponsor.supports === undefined || sponsor.supports === 'club' || teamIndex.has(sponsor.supports), item, `unknown supported team "${sponsor.supports}"`);
  }
  for (const pkg of data.packages) {
    requireContent(text(pkg.name) && list(pkg.includes), `packages.${pkg.id}`, 'name and inclusions are required');
    requireContent(pkg.priceAud === null || whole(pkg.priceAud, 1, Number.MAX_SAFE_INTEGER), `packages.${pkg.id}`, 'priceAud must be a positive whole dollar amount or null (on enquiry)');
  }
}
