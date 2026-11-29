export const sponsorTiers = ['major', 'gold', 'silver', 'community'] as const;
export interface Sponsor {
  id: string;
  name: string;
  tier: typeof sponsorTiers[number];
  blurb: string;
  since: number;
  supports?: string;
}

export interface SponsorshipPackage {
  id: string;
  name: string;
  priceAud: number | null;
  includes: readonly string[];
}

export const packages: readonly SponsorshipPackage[] = [
  { id: 'hoarding', name: 'Pitch-side hoarding board', priceAud: 900, includes: ['One 3 m board on Pitch 1', 'A listing on this page'] },
  { id: 'team', name: 'Team sponsor', priceAud: 1500, includes: ["Your name on one team’s training tops", 'A hoarding board'] },
  { id: 'gold', name: 'Gold partner', priceAud: 4000, includes: ['Training-kit logo', 'Two boards', 'A clubhouse banner'] },
  { id: 'major', name: 'Major partner', priceAud: null, includes: ['Shirt front', 'Naming the season programme', 'All Gold partner benefits'] },
];

export const sponsors: readonly Sponsor[] = [
  {
    id: "tidewater-bakehouse", name: "Tidewater Bakehouse", tier: "major", since: 2016, supports: "club",
    blurb: "Shirt-front partner, and the half-time sausage rolls.",
  },
  {
    id: "bend-physio", name: "Bend in the River Physiotherapy", tier: "gold", since: 2019, supports: "club",
    blurb: "Strapping on Saturdays and the injury clinic on Tuesday nights.",
  },
  {
    id: "mangrove-plumbing", name: "Mangrove Plumbing & Gas", tier: "gold", since: 2021, supports: "women-div2",
    blurb: "Women's Division 2 shirt sponsor since before the title.",
  },
  {
    id: "riverbank-hardware", name: "Riverbank Hardware", tier: "silver", since: 2012, supports: "club",
    blurb: "Line-marking paint, goal-net cable ties and advice.",
  },
  {
    id: "rowing-shed-cafe", name: "The Rowing Shed Café", tier: "silver", since: 2023, supports: "walking-50",
    blurb: "Walking Football's coffee, every Saturday.",
  },
  {
    id: "lighthouse-print", name: "Lighthouse Print Co.", tier: "community", since: 2018, supports: "club",
    blurb: "Prints the season programme and these hoarding boards.",
  },
  {
    id: "kingfisher-pharmacy", name: "Kingfisher Pharmacy", tier: "community", since: 2022, supports: "tadpoles-u7",
    blurb: "Sunscreen at every junior football festival.",
  },
  {
    id: "pelican-lane-pizza", name: "Pelican Lane Pizza", tier: "community", since: 2024, supports: "u13-girls",
    blurb: "Player-of-the-match pizza vouchers.",
  },
];
