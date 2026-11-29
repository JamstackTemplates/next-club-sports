export const groundAddress: string = "Orleigh Park\n68 Hill End Terrace\nWest End\nQLD\n4101\nAU";

export interface DemoGround {
  latitude: number;
  longitude: number;
  ferryStop: string;
  courts: string;
  river: string;
  street: string;
}

function getDemoGround(): DemoGround | null {
  return {
    // Coordinates are for the public park. The club facilities are illustrative.
    latitude: -27.490,
    longitude: 152.999,
    ferryStop: 'West End ferry terminal',
    courts: 'Riverside Courts',
    river: 'Brisbane River',
    street: 'Hill End Terrace',
  };
}

const [venue = '', streetAddress = '', locality = '', region = '', postcode = '', country = ''] = groundAddress.split('\n');
const townLine = [locality, region, postcode].filter(Boolean).join(' ');

export const ground = {
  venue,
  streetAddress,
  locality,
  region,
  postcode,
  country,
  townLine,
  mapAddress: [venue, streetAddress, townLine, country].filter(Boolean).join(', '),
  demo: getDemoGround(),
};

export function homeGround(facility: string, court = false) {
  return [court ? ground.demo?.courts ?? ground.venue : ground.venue, facility].filter(Boolean).join(', ');
}

export const club = { founded: 1974 };

export const honours = [
  { id: 'women-2026', year: 2026, title: 'Women’s Division 3 champions', detail: 'Promoted to Division 2' },
  { id: 'cup-2025', year: 2025, title: 'Division 4 Men', detail: 'District Cup winners' },
  { id: 'volunteer-2024', year: 2024, title: 'District Volunteer Club of the Year' },
  { id: 'netball-2019', year: 2019, title: 'Herons Open Netball', detail: 'Grand Final winners' },
  { id: 'founded-1974', year: 1974, title: 'Club founded', detail: 'First match played on Pitch 1' },
];
