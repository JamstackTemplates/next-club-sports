'use client';

import { useEffect, useState } from 'react';
import { ageBands, divisions, type AgeBand } from '../content/divisions';
import { teams, type Team } from '../content/teams';
import { ArtIcon } from './club-art';
import { KitShirt } from './programme-art';

const bandLabels: Record<AgeBand, string> = { kids: 'Kids (5–11)', teens: 'Teens (12–17)', adults: 'Adults (18+)' };
const availability: Record<Team['spots'], string> = { open: 'Spots open', waitlist: 'Waitlist', full: 'Full', trials: 'Trials' };

function Training({ team }: { team: Team }) {
  const sessions = new Map<string, string[]>();
  for (const { day, start, end } of team.training) {
    const time = `${start}–${end}`;
    const days = sessions.get(time);
    if (days) days.push(day);
    else sessions.set(time, [day]);
  }
  return <>{[...sessions].map(([time, days]) => <span className="block" key={time}>{days.join(' & ')} {time}</span>)}</>;
}

export function TeamRail() {
  const [ready, setReady] = useState(false);
  const [band, setBand] = useState<AgeBand>();
  const [spotsOnly, setSpotsOnly] = useState(false);
  useEffect(() => setReady(true), []);

  const visible = teams.filter(team => (!band || team.ageBand === band) && (!spotsOnly || team.spots === 'open'));

  return <>
    {ready && <div className="wrap mb-6 flex flex-wrap items-center gap-2 border-b border-line pb-5">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Age group">
        {ageBands.map(value => <button type="button" key={value} aria-pressed={band === value}
          onClick={() => setBand(band === value ? undefined : value)}
          className="cone-button flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-bold sm:px-4">
          <ArtIcon name="cone" className="size-5"/>{bandLabels[value]}
        </button>)}
      </div>
      <button type="button" aria-pressed={spotsOnly} onClick={() => setSpotsOnly(!spotsOnly)}
        className="cone-button flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-bold sm:px-4">
        <ArtIcon name="cone" className="size-5"/>Spots open only
      </button>
      <p className="w-full pt-1 text-sm font-bold text-muted sm:ml-auto sm:w-auto" aria-live="polite">Showing {visible.length} {visible.length === 1 ? 'team' : 'teams'}</p>
    </div>}
    {!visible.length && <p className="wrap border-y border-line py-6">No teams match. Choose another age group or turn off the spots filter.</p>}
    {divisions.map((division, index) => {
      const squad = visible.filter(team => team.divisionId === division.id);
      if (!squad.length) return null;
      return <section key={division.id} id={division.id} className={`scroll-mt-4 border-y border-line/75 ${index % 2 ? 'turf-wash' : ''}`}>
        <div className="wrap py-8 sm:py-11">
          <header className="mb-5 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2 border-b-2 border-line pb-3">
            <h2 className="display text-2xl text-accent-ink sm:text-4xl">{division.name}</h2>
            <p className="text-sm font-extrabold tracking-wide text-sky-ink uppercase">Ages {division.ages} · {division.format} · {division.code}</p>
            <p className="w-full text-muted">{division.blurb}</p>
          </header>
          <div className="relative">
            <div className="wood-rail art absolute top-[1.1rem] bottom-4 left-3 w-5 md:inset-x-0 md:bottom-auto md:h-6 md:w-auto" aria-hidden="true"/>
            <ul className="relative grid gap-4 px-0.5 md:flex md:flex-wrap md:justify-center md:gap-5 md:px-5 lg:gap-8">
              {squad.map(team => <li key={team.id} className="team-entry grid grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-2 md:block md:w-[calc((100%-2.5rem)/3)] lg:w-[calc((100%-4rem)/3)]">
                <KitShirt number={team.shirtNumber} name={team.name} variant={division.code === 'netball' ? 'netball' : division.id === 'walking' ? 'walking' : 'shirt'}
                  className="relative z-1 -ml-2 w-29 md:mx-auto md:h-45 md:w-auto"/>
                <div className="relative border border-line bg-surface px-3 py-3 sm:px-4 md:mt-1">
                  <span aria-hidden="true" className="art absolute -top-2 left-5 size-3 rounded-full border-2 border-[#775d48] bg-[#d2ae69]"/>
                  <h3 className="text-base font-extrabold sm:text-lg">{team.name}</h3>
                  <p className="text-sm font-semibold text-muted capitalize">{team.ageGroup} · {team.gender} · {division.format}</p>
                  <dl className="my-2 space-y-1 text-sm">
                    <div className="flex flex-wrap gap-x-2"><dt className="font-bold">Training</dt><dd><Training team={team}/></dd></div>
                    <div className="flex flex-wrap gap-x-2"><dt className="font-bold">Match day</dt><dd>{team.matchDay}</dd></div>
                    <div className="flex flex-wrap gap-x-2"><dt className="font-bold">Coach</dt><dd>{team.coach}</dd></div>
                  </dl>
                  <span className="stamp inline-block" data-state={team.spots}>{availability[team.spots]}</span>
                </div>
              </li>)}
            </ul>
            <div className="art relative mt-4 hidden h-9 border-x-6 border-[#6b483a] md:block" aria-hidden="true">
              <div className="wood-bench -mx-2 h-4"/>
              <ArtIcon name="boot" className="ml-10 size-5 -rotate-8 text-accent-ink"/>
            </div>
          </div>
        </div>
      </section>;
    })}
  </>;
}
