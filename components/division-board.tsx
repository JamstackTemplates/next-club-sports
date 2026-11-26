import type { ReactNode } from 'react';
import { divisions } from '../content/divisions';
import { ArtIcon } from './club-art';
import { SiteLink } from './site-link';

const positions = [
  ['20%', '23%'], ['54%', '20%'], ['79%', '36%'], ['42%', '47%'],
  ['21%', '67%'], ['65%', '72%'], ['37%', '83%'],
];

export function DivisionBoard({ children }: { children: ReactNode }) {
  return <div className="grid items-center gap-7 lg:grid-cols-[1.14fr_1fr] lg:gap-12">
    <div className="relative mx-auto w-full max-w-2xl overflow-hidden border-6 border-[#725043] bg-[#2b613c] shadow-[4px_5px_0_#31212a3b]">
      <svg viewBox="0 0 600 388" className="art block w-full" aria-hidden="true">
        <defs><marker id="chalk-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="m1 1 7 4-7 4" fill="none" stroke="#f6edd2" strokeWidth="1.6"/></marker></defs>
        <path d="M0 0h600v388H0Z" fill="#2b613c"/>
        <path d="M0 0h93v388H0Zm180 0h90v388h-90Zm176 0h90v388h-90Zm176 0h68v388h-68Z" fill="#59845b" opacity=".44"/>
        <g stroke="#e6edd8" strokeWidth="2.6" fill="none" opacity=".79">
          <path d="M28 22h544v342H28Zm272 0v342M28 131h91v124H28m544-124h-91v124h91M28 171h38v44H28m544-44h-38v44h38"/>
          <circle cx="300" cy="193" r="58"/><circle cx="300" cy="193" r="4" fill="#e6edd8"/>
        </g>
        <g stroke="#f6edd2" strokeWidth="2" strokeDasharray="7 5" fill="none" opacity=".9" markerEnd="url(#chalk-arrow)">
          <path d="M168 98q39 18 77 45"/><path d="M351 247q42-20 63-54"/><path d="M164 271q36-36 67-38"/>
        </g>
      </svg>
      <ul className="absolute inset-0">
        {divisions.map((division, index) => <li key={division.id} style={{ left: positions[index % positions.length][0], top: positions[index % positions.length][1] }} className="absolute -translate-1/2">
          <SiteLink className="group flex items-center gap-1 whitespace-nowrap text-[#fff2d5] hover:text-white" href={`/teams/#${division.id}`}>
            <span className="art grid size-6 shrink-0 place-content-center rounded-full border-2 border-[#f4e5c5] bg-[#7a1e3a] shadow-[1px_2px_0_#211e25] group-hover:bg-[#9e2c50] sm:size-9"><ArtIcon name={division.code} className="size-3.5 sm:size-5"/></span>
            <span className="bg-[#254f32] px-0.5 text-[.62rem] font-extrabold sm:text-xs">{division.name}</span>
          </SiteLink>
        </li>)}
      </ul>
    </div>
    <div>
      {children}
      <ul className="mt-3 border-t border-line">
        {divisions.map(division => <li key={division.id} className="border-b border-line">
          <SiteLink className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3" href={`/teams/#${division.id}`}>
            <span className="font-extrabold text-accent-ink">{division.name}</span>
            <span className="text-right text-sm font-semibold text-muted">{division.ages} · {division.format}</span>
          </SiteLink>
        </li>)}
      </ul>
    </div>
  </div>;
}
