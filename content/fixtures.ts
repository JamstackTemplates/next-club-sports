export const fixtureStatuses = ['scheduled', 'postponed', 'cancelled', 'played'] as const;
export const fixtureVenues = ['home', 'away'] as const;
import { homeGround } from './club.ts';

export interface Fixture {
  id: string;
  round: string;
  date: string;
  kickoff: string;
  teamId: string;
  opponent: string;
  venue: typeof fixtureVenues[number];
  ground: string;
  status: typeof fixtureStatuses[number];
  result?: { rovers: number; opponent: number };
  note?: string;
}

export const fixtures: readonly Fixture[] = [
  {
    id: "2027-02-13-div1-men-bridgeview-athletic", round: "pre-season",
    date: "2027-02-13", kickoff: "15:00",
    teamId: "div1-men", opponent: "Bridgeview Athletic",
    venue: "home", ground: homeGround('Pitch 1'),
    status: "scheduled",
  },
  {
    id: "2027-02-13-women-div2-saltwater-city", round: "pre-season",
    date: "2027-02-13", kickoff: "13:00",
    teamId: "women-div2", opponent: "Saltwater City",
    venue: "away", ground: "Saltwater Park",
    status: "scheduled",
  },
  {
    id: "2027-02-20-div1-men-ironbark-united", round: "pre-season",
    date: "2027-02-20", kickoff: "15:00",
    teamId: "div1-men", opponent: "Ironbark United",
    venue: "away", ground: "Ironbark Reserve",
    status: "scheduled",
  },
  {
    id: "2027-02-20-u15-boys-kingfisher-point-fc", round: "pre-season",
    date: "2027-02-20", kickoff: "10:00",
    teamId: "u15-boys", opponent: "Kingfisher Point FC",
    venue: "home", ground: homeGround('Pitch 2'),
    status: "scheduled",
  },

  {
    id: "2027-03-06-u13-girls-hillcrest-harriers", round: "1",
    date: "2027-03-06", kickoff: "09:30",
    teamId: "u13-girls", opponent: "Hillcrest Harriers",
    venue: "home", ground: homeGround('Pitch 2'),
    status: "scheduled",
  },
  {
    id: "2027-03-06-u15-boys-bridgeview-athletic", round: "1",
    date: "2027-03-06", kickoff: "10:30",
    teamId: "u15-boys", opponent: "Bridgeview Athletic",
    venue: "away", ground: "Bridgeview Fields",
    status: "scheduled",
  },
  {
    id: "2027-03-06-netball-open-saltwater-city", round: "1",
    date: "2027-03-06", kickoff: "11:00",
    teamId: "netball-open", opponent: "Saltwater City",
    venue: "home", ground: homeGround('Court 1', true),
    status: "scheduled",
  },
  {
    id: "2027-03-06-div4-men-kingfisher-point-fc", round: "1",
    date: "2027-03-06", kickoff: "13:00",
    teamId: "div4-men", opponent: "Kingfisher Point FC",
    venue: "home", ground: homeGround('Pitch 1'),
    status: "scheduled",
  },
  {
    id: "2027-03-06-women-div2-mangrove-bay-rangers", round: "1",
    date: "2027-03-06", kickoff: "14:00",
    teamId: "women-div2", opponent: "Mangrove Bay Rangers",
    venue: "away", ground: "Mangrove Bay Oval",
    status: "scheduled",
  },
  {
    id: "2027-03-06-div1-men-kingfisher-point-fc", round: "1",
    date: "2027-03-06", kickoff: "15:00",
    teamId: "div1-men", opponent: "Kingfisher Point FC",
    venue: "home", ground: homeGround('Pitch 1'),
    status: "scheduled",
  },
  {
    id: "2027-03-07-masters-o35-hillcrest-harriers", round: "1",
    date: "2027-03-07", kickoff: "09:00",
    teamId: "masters-o35", opponent: "Hillcrest Harriers",
    venue: "away", ground: "Hillcrest Common",
    status: "scheduled",
  },

  {
    id: "2027-03-13-u13-girls-saltwater-city", round: "2",
    date: "2027-03-13", kickoff: "09:00",
    teamId: "u13-girls", opponent: "Saltwater City",
    venue: "away", ground: "Saltwater Park",
    status: "scheduled",
  },
  {
    id: "2027-03-13-u15-boys-kingfisher-point-fc", round: "2",
    date: "2027-03-13", kickoff: "10:30",
    teamId: "u15-boys", opponent: "Kingfisher Point FC",
    venue: "home", ground: homeGround('Pitch 2'),
    status: "scheduled",
  },
  {
    id: "2027-03-13-netball-open-hillcrest-harriers", round: "2",
    date: "2027-03-13", kickoff: "12:00",
    teamId: "netball-open", opponent: "Hillcrest Harriers",
    venue: "away", ground: "Hillcrest Courts",
    status: "postponed",
    note: "Courts being resurfaced; new date to be confirmed.",
  },
  {
    id: "2027-03-13-women-div2-ironbark-united", round: "2",
    date: "2027-03-13", kickoff: "15:00",
    teamId: "women-div2", opponent: "Ironbark United",
    venue: "home", ground: homeGround('Pitch 1'),
    status: "scheduled",
  },
  {
    id: "2027-03-13-div1-men-mangrove-bay-rangers", round: "2",
    date: "2027-03-13", kickoff: "15:00",
    teamId: "div1-men", opponent: "Mangrove Bay Rangers",
    venue: "away", ground: "Mangrove Bay Oval",
    status: "scheduled",
  },
  {
    id: "2027-03-14-masters-o35-ironbark-united", round: "2",
    date: "2027-03-14", kickoff: "09:00",
    teamId: "masters-o35", opponent: "Ironbark United",
    venue: "home", ground: homeGround('Pitch 1'),
    status: "scheduled",
  },

  {
    id: "2027-03-20-div4-men-hillcrest-harriers", round: "3",
    date: "2027-03-20", kickoff: "13:00",
    teamId: "div4-men", opponent: "Hillcrest Harriers",
    venue: "home", ground: homeGround('Pitch 1'),
    status: "scheduled",
  },
  {
    id: "2027-03-20-women-div2-bridgeview-athletic", round: "3",
    date: "2027-03-20", kickoff: "14:00",
    teamId: "women-div2", opponent: "Bridgeview Athletic",
    venue: "away", ground: "Bridgeview Fields",
    status: "scheduled",
  },
  {
    id: "2027-03-20-div1-men-hillcrest-harriers", round: "3",
    date: "2027-03-20", kickoff: "15:00",
    teamId: "div1-men", opponent: "Hillcrest Harriers",
    venue: "home", ground: homeGround('Pitch 1'),
    status: "scheduled",
  },
];
