'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { fixtures, type Fixture } from '../content/fixtures';
import { teams } from '../content/teams';
import { calendarDate, fixtureDateTime, fixtureFallback, sortFixtures, upcomingFixtures } from '../lib/club-calendar';
import { ArtIcon } from './club-art';
import { useClubClock } from './live-status';
import { SiteLink } from './site-link';

const teamIndex = new Map(teams.map(team => [team.id, team]));
const ordered = sortFixtures(fixtures);
const rounds = [...new Set(ordered.map(fixture => fixture.round))].sort((a, b) =>
  (a === 'pre-season' ? 0 : Number(a)) - (b === 'pre-season' ? 0 : Number(b)),
);
const venueLabels = { all: 'All', home: 'Home', away: 'Away' } as const;
const labels: Record<Fixture['status'], string> = {
  scheduled: 'Scheduled', postponed: 'Postponed', cancelled: 'Cancelled', played: 'Played',
};

function KickoffClock({ time }: { time: string }) {
  const [hour, minute] = time.split(':').map(Number);
  return <svg className="art mx-auto size-13 sm:size-19" viewBox="0 0 80 80" aria-hidden="true">
    <circle cx="40" cy="40" r="37" fill="#f5e8c9" stroke="#19191e" strokeWidth="4"/>
    {[0,30,60,90,120,150,180,210,240,270,300,330].map(angle =>
      <path key={angle} d="M40 8v6" stroke="#492e34" strokeWidth="2" transform={`rotate(${angle} 40 40)`}/>,
    )}
    <path d="M40 40V23" stroke="#261f24" strokeWidth="4" transform={`rotate(${hour*30+minute/2} 40 40)`}/>
    <path d="M40 40V16" stroke="#7a1e3a" strokeWidth="3" transform={`rotate(${minute*6} 40 40)`}/>
    <circle cx="40" cy="40" r="3.5" fill="#261f24"/>
  </svg>;
}

function Fallback({ link }: { link?: boolean }) {
  return <p className="max-w-xl">{fixtureFallback()} {link ? <SiteLink href="/fixtures/" className="font-bold underline">See the full fixture list.</SiteLink> : <a href="#fixture-list" className="font-bold underline">See the full fixture list.</a>}</p>;
}

export function NextMatch({ children }: { children: ReactNode }) {
  const now = useClubClock();
  const next = now ? upcomingFixtures(now)[0] : undefined;
  const rovers = next ? teamIndex.get(next.teamId)!.name : '';
  const home = next?.venue === 'home';
  return <section className="turf-field halfway grass-top border-b-4 border-[#294535] py-9 sm:py-13">
    <div className="wrap max-w-4xl px-1 sm:px-8">
      <div className="score-roof h-5" aria-hidden="true"/>
      <div className="scoreboard relative px-3 py-5 sm:px-8 sm:py-6" aria-live="polite">
        <h2 className="display mb-4 text-center text-lg tracking-[.16em] text-[#e8cf9f] sm:text-2xl">{children}</h2>
        {next ? <>
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center sm:gap-5">
            <div><p className="mb-1 text-xs font-extrabold tracking-widest text-[#e8cf9f] uppercase">Home</p><p className="score-slot grid min-h-15 place-content-center px-1.5 py-2 font-extrabold sm:min-h-19 sm:text-xl">{home ? rovers : next.opponent}</p></div>
            <KickoffClock time={next.kickoff}/>
            <div><p className="mb-1 text-xs font-extrabold tracking-widest text-[#e8cf9f] uppercase">Away</p><p className="score-slot grid min-h-15 place-content-center px-1.5 py-2 font-extrabold sm:min-h-19 sm:text-xl">{home ? next.opponent : rovers}</p></div>
          </div>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center"><time className="score-flip numerals px-2 py-1 text-3xl" dateTime={fixtureDateTime(next)}>{next.kickoff}</time><span className="text-sm font-bold sm:text-base">{calendarDate(next.date)} · {home ? 'Home' : 'Away'} · {next.ground}</span></p>
        </> : <div className="score-slot grid min-h-22 place-items-center p-4 text-center"><Fallback link/></div>}
      </div>
      <div aria-hidden="true" className="mx-auto flex h-4 w-4/5 justify-between border-x-8 border-[#725043]"/>
    </div>
  </section>;
}

export function ComingFixtures({ children, staticTitle }: { children: ReactNode; staticTitle: ReactNode }) {
  const now = useClubClock();
  const next = (now ? upcomingFixtures(now) : ordered.filter(fixture => fixture.status === 'scheduled')).slice(0, 4);
  if (!next.length) return <p className="border-y border-line py-4 text-muted">No upcoming fixtures are listed. Check the full programme for results and updates.</p>;
  return <>
    <h3 className="display text-xl text-accent-ink">{now ? children : staticTitle}</h3>
    <ol className="grid gap-x-10 sm:grid-cols-2">
    {next.map(fixture => <li key={fixture.id} className="flex items-center gap-3 border-b border-line py-4">
      <span className="grid size-9 shrink-0 place-content-center rounded-full border border-accent-ink text-sm font-extrabold text-accent-ink" aria-label={fixture.venue}>{fixture.venue === 'home' ? 'H' : 'A'}</span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-sky-ink">{calendarDate(fixture.date, { weekday: 'short', day: 'numeric', month: 'short' })}</p>
        <p className="font-extrabold">{teamIndex.get(fixture.teamId)!.name} <span className="font-medium">{fixture.venue === 'home' ? 'v' : '@'} {fixture.opponent}</span></p>
      </div>
      <span className="w-4 shrink-0 border-b-2 border-dotted border-line sm:w-8" aria-hidden="true"/>
      <time className="numerals shrink-0 text-3xl text-accent-ink" dateTime={fixtureDateTime(fixture)}>{fixture.kickoff}</time>
    </li>)}
    </ol>
  </>;
}

type FilterVenue = 'all' | Fixture['venue'];
const initialFilters = { team: '', venue: 'all' as FilterVenue };

function readFilters(): typeof initialFilters {
  const query = new URLSearchParams(window.location.search);
  const team = query.get('team') || '';
  const venue = query.get('venue');
  return { team: teamIndex.has(team) ? team : '', venue: venue === 'home' || venue === 'away' ? venue : 'all' };
}

function FlipScore({ result }: { result: NonNullable<Fixture['result']> }) {
  return <span className="inline-flex items-center gap-1" role="img" aria-label={`Rovers ${result.rovers}, opponent ${result.opponent}`}>
    <span className="score-flip numerals min-w-6 px-1 py-0.5 text-center text-xl text-[#fff3db]" aria-hidden="true">{result.rovers}</span>
    <span aria-hidden="true">–</span>
    <span className="score-flip numerals min-w-6 px-1 py-0.5 text-center text-xl text-[#fff3db]" aria-hidden="true">{result.opponent}</span>
  </span>;
}

export function FixturesProgramme({ nextLabel }: { nextLabel: ReactNode }) {
  const now = useClubClock();
  const next = now ? upcomingFixtures(now)[0] : undefined;
  const [filters, setFilters] = useState(initialFilters);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    function sync() { setFilters(readFilters()); }
    sync();
    setReady(true);
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  function change(team: string, venue: FilterVenue) {
    setFilters({ team, venue });
    const url = new URL(window.location.href);
    if (team) url.searchParams.set('team', team);
    else url.searchParams.delete('team');
    if (venue !== 'all') url.searchParams.set('venue', venue);
    else url.searchParams.delete('venue');
    url.hash = '';
    window.history.replaceState(null, '', url);
  }
  const matches = (fixture: Fixture) => (!filters.team || fixture.teamId === filters.team) && (filters.venue === 'all' || fixture.venue === filters.venue);
  const count = ordered.filter(matches).length;

  return <>
    <div className="scoreboard print-hide mb-7 grid items-center gap-3 px-4 py-3 sm:grid-cols-[auto_1fr] sm:gap-6" aria-live="polite">
      <h2 className="display shrink-0 text-[#e8cf9f]">{nextLabel}</h2>
      {next ? <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <time className="score-flip numerals px-2 py-1 text-3xl" dateTime={fixtureDateTime(next)}>{next.kickoff}</time>
        <p className="font-bold">{teamIndex.get(next.teamId)!.name} {next.venue === 'home' ? 'v' : '@'} {next.opponent}</p>
        <p className="text-sm">{calendarDate(next.date)} · {next.ground}</p>
      </div> : <Fallback/>}
    </div>
    {ready && <div className="print-hide mb-6 flex flex-wrap items-end gap-4 border border-line bg-surface p-4 sm:gap-8">
      <label className="grid gap-1 font-bold">Team
        <select value={filters.team} onChange={event => change(event.target.value, filters.venue)} className="min-h-11 max-w-full appearance-none border border-line bg-bg py-1 pr-9 pl-3 text-sm font-semibold">
          <option value="">All teams</option>
          {teams.map(team => <option key={team.id} value={team.id}>{team.name}</option>)}
        </select>
      </label>
      <div className="grid gap-1">
        <span className="font-bold" id="venue-filter">Venue</span>
        <div className="flex" role="group" aria-labelledby="venue-filter">
          {(['all','home','away'] as const).map(value => <button key={value} type="button" aria-pressed={filters.venue === value} onClick={() => change(filters.team, value)}
            className="cone-button flex min-h-11 items-center gap-1 px-3 text-sm font-bold capitalize sm:px-4">{value === 'all' ? null : <ArtIcon name={value} className="size-4"/>}{venueLabels[value]}</button>)}
        </div>
      </div>
      <p className="pb-2 text-sm font-bold text-muted" role="status">Showing {count} {count === 1 ? 'fixture' : 'fixtures'}</p>
    </div>}
    {ready && !count && <div className="print-hide my-6 border-y border-line py-5">
      <p className="font-bold">No fixtures match</p>
      <button type="button" className="button button-quiet mt-3" onClick={() => change('', 'all')}>Reset filters</button>
    </div>}
    <div id="fixture-list" className="fixture-list space-y-7">
      {rounds.map(round => {
        const entries = ordered.filter(fixture => fixture.round === round);
        return <table key={round} hidden={!entries.some(matches)} className="fixture-round w-full border border-line bg-surface text-left">
        <caption className="bg-accent px-4 py-2.5 text-left display text-sm text-on-accent sm:text-base">{round === 'pre-season' ? 'Pre-season' : `Round ${round}`} · {calendarDate(entries[0].date, { weekday: 'short', day: 'numeric', month: 'long' })}</caption>
        <thead className="fixture-columns">
          <tr className="border-b border-line text-xs font-bold tracking-widest text-muted uppercase"><th scope="col" className="px-4 py-2">Kick-off</th><th scope="col" className="px-4 py-2">Match</th><th scope="col" className="px-4 py-2">Ground</th><th scope="col" className="px-4 py-2">Status</th></tr>
        </thead>
        <tbody>{entries.map(fixture => {
          const team = teamIndex.get(fixture.teamId)!;
          const home = fixture.venue === 'home';
          const nextUp = next?.id === fixture.id;
          return <tr key={fixture.id} id={fixture.id} hidden={!matches(fixture)} className="fixture-row border-b border-line">
            <td className="fixture-kickoff ticket-stub px-4 py-3 align-top sm:w-33">
              <time dateTime={fixtureDateTime(fixture)} className="grid gap-1">
                <span className="numerals text-3xl text-accent-ink">{fixture.kickoff}</span>
                <span className="text-xs font-bold text-muted">{calendarDate(fixture.date, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
              </time>
            </td>
            <td className="fixture-match px-4 py-3 align-top">
              <div className="flex items-start gap-2">
                <span aria-hidden="true" className="art numerals grid size-8 shrink-0 place-content-center rounded-full bg-sky text-xl text-[#281f28]">{team.shirtNumber}</span>
                <div><p className="font-extrabold">{team.name} <span className="font-semibold">{home ? 'v' : '@'} {fixture.opponent}</span></p>
                  {fixture.note && <p className="mt-1 text-sm text-muted">{fixture.note}</p>}
                </div>
              </div>
            </td>
            <td className="fixture-ground px-4 py-3 text-sm align-top"><span className="font-extrabold">{home ? 'Home' : 'Away'}</span> · {fixture.ground}</td>
            <td className="fixture-status px-4 py-3 text-sm align-top">
              <div className="flex flex-wrap items-center gap-2">
                {nextUp && <span className="bg-sky px-1.5 py-0.5 text-xs font-extrabold whitespace-nowrap text-[#192e3a] uppercase">Next up</span>}
                <span className="stamp inline-block" data-state={fixture.status}>{labels[fixture.status]}</span>
                {fixture.status === 'played' && fixture.result && team.divisionId !== 'mini-rovers' && <FlipScore result={fixture.result}/>}
              </div>
            </td>
          </tr>;
        })}</tbody>
      </table>;
      })}
    </div>
  </>;
}
