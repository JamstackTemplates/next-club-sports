import type { AgeBand } from './divisions.ts';

export const spotsOptions = ['open', 'waitlist', 'full', 'trials'] as const;
export const genders = ['mixed', 'girls', 'boys', 'women', 'men', 'open'] as const;
export const trainingDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
export interface Team {
  id: string;
  name: string;
  divisionId: string;
  ageBand: AgeBand;
  ageGroup: string;
  gender: typeof genders[number];
  shirtNumber: number;
  training: readonly { day: typeof trainingDays[number]; start: string; end: string }[];
  matchDay: string;
  coach: string;
  spots: typeof spotsOptions[number];
}

export const teams: readonly Team[] = [
  {
    id: "tadpoles-u7", name: "Tadpoles", divisionId: "mini-rovers", ageBand: "kids",
    ageGroup: "U6–U7", gender: "mixed", shirtNumber: 7,
    training: [{ day: "Tue", start: "16:30", end: "17:30" }],
    matchDay: "Sat 08:00 festival", coach: "Priya N.", spots: "open",
  },
  {
    id: "kookaburras-u9", name: "Kookaburras", divisionId: "mini-rovers", ageBand: "kids",
    ageGroup: "U8–U9", gender: "mixed", shirtNumber: 9,
    training: [{ day: "Tue", start: "16:30", end: "17:30" }],
    matchDay: "Sat 08:30 festival", coach: "Dom K.", spots: "open",
  },
  {
    id: "otters-u11", name: "Otters", divisionId: "mini-rovers", ageBand: "kids",
    ageGroup: "U10–U11", gender: "mixed", shirtNumber: 11,
    training: [{ day: "Tue", start: "17:00", end: "18:00" }],
    matchDay: "Sat 09:00 festival", coach: "Hana W.", spots: "waitlist",
  },
  {
    id: "u13-girls", name: "U13 Girls", divisionId: "youth", ageBand: "teens",
    ageGroup: "U13", gender: "girls", shirtNumber: 13,
    training: [{ day: "Tue", start: "17:30", end: "18:45" }, { day: "Thu", start: "17:30", end: "18:45" }],
    matchDay: "Sat morning", coach: "Leah M.", spots: "open",
  },
  {
    id: "u15-boys", name: "U15 Boys", divisionId: "youth", ageBand: "teens",
    ageGroup: "U15", gender: "boys", shirtNumber: 15,
    training: [{ day: "Tue", start: "17:30", end: "18:45" }, { day: "Thu", start: "17:30", end: "18:45" }],
    matchDay: "Sat morning", coach: "Tomasi F.", spots: "full",
  },
  {
    id: "div1-men", name: "Division 1 Men", divisionId: "senior-men", ageBand: "adults",
    ageGroup: "Open", gender: "men", shirtNumber: 1,
    training: [{ day: "Tue", start: "19:00", end: "20:30" }, { day: "Thu", start: "19:00", end: "20:30" }],
    matchDay: "Sat 15:00", coach: "Marco D.", spots: "trials",
  },
  {
    id: "div4-men", name: "Division 4 Men", divisionId: "senior-men", ageBand: "adults",
    ageGroup: "Open", gender: "men", shirtNumber: 4,
    training: [{ day: "Thu", start: "19:00", end: "20:30" }],
    matchDay: "Sat 13:00", coach: "Sean O.", spots: "open",
  },
  {
    id: "women-div2", name: "Women's Division 2", divisionId: "senior-women", ageBand: "adults",
    ageGroup: "Open", gender: "women", shirtNumber: 2,
    training: [{ day: "Tue", start: "18:45", end: "20:15" }, { day: "Thu", start: "18:45", end: "20:15" }],
    matchDay: "Sat 14:00/15:00", coach: "Ruth A.", spots: "open",
  },
  {
    id: "masters-o35", name: "Over-35s", divisionId: "masters", ageBand: "adults",
    ageGroup: "35+", gender: "men", shirtNumber: 35,
    training: [{ day: "Wed", start: "19:00", end: "20:15" }],
    matchDay: "Sun 09:00", coach: "Gary P.", spots: "open",
  },
  {
    id: "netball-u11", name: "Herons U11 Netball", divisionId: "netball", ageBand: "kids",
    ageGroup: "U9–U11", gender: "mixed", shirtNumber: 21,
    training: [{ day: "Wed", start: "16:30", end: "17:30" }],
    matchDay: "Sat 09:00", coach: "Mele T.", spots: "waitlist",
  },
  {
    id: "netball-open", name: "Herons Open Netball", divisionId: "netball", ageBand: "adults",
    ageGroup: "Open", gender: "open", shirtNumber: 22,
    training: [{ day: "Wed", start: "18:00", end: "19:15" }],
    matchDay: "Sat 11:00/12:00", coach: "Jo B.", spots: "open",
  },
  {
    id: "walking-50", name: "Walking Football", divisionId: "walking", ageBand: "adults",
    ageGroup: "50+", gender: "mixed", shirtNumber: 50,
    training: [{ day: "Sat", start: "07:30", end: "08:30" }],
    matchDay: "Social only", coach: "Bev R.", spots: "open",
  },
];
