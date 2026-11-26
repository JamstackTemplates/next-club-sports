import type { OpeningHours } from '../lib/hours.ts';

export const season = { name: 'Season 2027', kickoff: '2027-03-06', lastRound: '2027-08-28' };

export const clubhouse: { opens: string; closes: string; hours: readonly OpeningHours[] } = {
  opens: '2027-01-23',
  closes: '2027-08-29',
  hours: [
    { day: 'Monday' },
    { day: 'Tuesday', opens: '16:30', closes: '21:00' },
    { day: 'Wednesday', opens: '18:00', closes: '21:00' },
    { day: 'Thursday', opens: '16:30', closes: '21:00' },
    { day: 'Friday' },
    { day: 'Saturday', opens: '07:30', closes: '18:00' },
    { day: 'Sunday', opens: '08:00', closes: '13:00' },
  ],
};

export interface KeyDate {
  id: string;
  date: string;
  label: string;
  detail: string;
}

export const keyDates: readonly KeyDate[] = [
  { id: 'rego-opens', date: '2026-11-01', label: 'Registrations open', detail: 'Send a registration enquiry any time.' },
  { id: 'early-bird', date: '2026-12-31', label: 'Early-bird ends', detail: '$20 off every fee band until midnight.' },
  { id: 'come-and-try-1', date: '2027-01-23', label: 'Come-and-try day', detail: 'Orleigh Park, 08:00–11:00. Bring boots and water.' },
  { id: 'come-and-try-2', date: '2027-01-30', label: 'Come-and-try day', detail: 'Same time, same place, more oranges.' },
  { id: 'grading', date: '2027-02-06', label: 'Youth and senior grading', detail: '08:00 youth, 13:00 seniors and women.' },
  { id: 'rego-closes', date: '2027-02-28', label: 'Registrations close', detail: 'Late enquiries join waitlists.' },
  { id: 'kickoff', date: '2027-03-06', label: 'Round 1 kicks off', detail: 'First home game 09:30, Pitch 2.' },
];

export interface Fee {
  id: string;
  label: string;
  divisions: readonly string[];
  ages: string;
  priceAud: number;
  includes: readonly string[];
}

export const fees: readonly Fee[] = [
  { id: 'mini-u7', label: 'Mini Rovers U6–U7', divisions: ['mini-rovers'], ages: '5–7', priceAud: 150, includes: ['Shirt to keep', 'Ball', 'Insurance'] },
  { id: 'mini-u11', label: 'Mini Rovers U8–U11', divisions: ['mini-rovers'], ages: '8–11', priceAud: 210, includes: ['Club socks', 'Insurance', 'End-of-season medal'] },
  { id: 'youth', label: 'Youth U12–U17', divisions: ['youth'], ages: '12–17', priceAud: 260, includes: ['Socks', 'Training top', 'Insurance'] },
  { id: 'senior', label: 'Senior Men & Women', divisions: ['senior-men', 'senior-women'], ages: '18+', priceAud: 340, includes: ['Match kit loan', 'Insurance', 'Ground hire'] },
  { id: 'masters', label: 'Masters Over-35', divisions: ['masters'], ages: '35+', priceAud: 300, includes: ['Match kit loan', 'Insurance'] },
  { id: 'netball-junior', label: 'Netball U9–U11', divisions: ['netball'], ages: '9–11', priceAud: 180, includes: ['Bib loan', 'Court hire', 'Insurance'] },
  { id: 'netball-open', label: 'Netball Open', divisions: ['netball'], ages: '18+', priceAud: 240, includes: ['Bib loan', 'Court hire', 'Insurance'] },
  { id: 'walking', label: 'Walking Football 50+', divisions: ['walking'], ages: '50+', priceAud: 90, includes: ['Insurance', 'A cup of coffee every week'] },
];

export const discounts = {
  earlyBird: { amount: 20, until: 'early-bird' },
  sibling: { amount: 25 },
  fairGo: { name: 'Fair Go Fund', detail: 'Ask the registrar in confidence.' },
};
