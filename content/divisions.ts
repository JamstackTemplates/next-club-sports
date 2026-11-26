export const ageBands = ['kids', 'teens', 'adults'] as const;
export type AgeBand = typeof ageBands[number];
export interface Division {
  id: string;
  name: string;
  ages: string;
  minAge: number;
  maxAge: number | null;
  ageBands: readonly AgeBand[];
  code: 'football' | 'netball';
  format: string;
  blurb: string;
}

export const divisions: readonly Division[] = [
  {
    id: "mini-rovers", name: "Mini Rovers", ages: "5–11",
    minAge: 5, maxAge: 11, ageBands: ["kids"], code: "football",
    format: "4v4 to 9v9",
    blurb: "First touches, small goals, no scores, no ladders, lots of oranges at half-time.",
  },
  {
    id: "youth", name: "Youth", ages: "12–17",
    minAge: 12, maxAge: 17, ageBands: ["teens"], code: "football",
    format: "9v9 and 11v11",
    blurb: "Graded teams that play in the district competition on Saturday mornings.",
  },
  {
    id: "senior-men", name: "Senior Men", ages: "18+",
    minAge: 18, maxAge: null, ageBands: ["adults"], code: "football",
    format: "11v11",
    blurb: "From the Division 1 first team to Division 4, where nobody minds who scored.",
  },
  {
    id: "senior-women", name: "Senior Women", ages: "18+",
    minAge: 18, maxAge: null, ageBands: ["adults"], code: "football",
    format: "11v11",
    blurb: "Promoted after a title in 2026. All abilities are welcome in the second squad.",
  },
  {
    id: "masters", name: "Masters", ages: "35+",
    minAge: 35, maxAge: null, ageBands: ["adults"], code: "football",
    format: "11v11",
    blurb: "Sunday-morning football for Over-35s with a firm no-slide-tackles culture.",
  },
  {
    id: "netball", name: "Netball", ages: "9+",
    minAge: 9, maxAge: null, ageBands: ["kids", "teens", "adults"], code: "netball",
    format: "7-a-side",
    blurb: "Junior skills sessions and open Saturday netball on the Riverside Courts.",
  },
  {
    id: "walking", name: "Walking Football", ages: "50+",
    minAge: 50, maxAge: null, ageBands: ["adults"], code: "football",
    format: "6v6 walking",
    blurb: "No running, no contact, and the best coffee at the club.",
  },
];
