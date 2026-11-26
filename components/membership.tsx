import type { ReactNode } from 'react';
import { fees } from '../content/season';
import { price } from '../lib/club-calendar';
import { Crest } from './club-art';
import { EarlyBirdStamp } from './live-status';

function SetPieceLayout({ children }: { children: ReactNode }) {
  return <ol className="turf-field halfway grid gap-6 border-4 border-[#25442d] p-5 sm:p-7 md:grid-cols-3 md:gap-9">{children}</ol>;
}
function Position({ number, children }: { number: number; children: ReactNode }) {
  return <li className="set-position relative grid grid-cols-[2.75rem_minmax(0,1fr)] items-start gap-3 md:grid-cols-1 md:gap-4">
    <span className="numerals grid size-11 place-items-center rounded-full border-2 border-[#fff2d3] text-4xl md:size-13" aria-hidden="true">{number}</span>
    <svg className="art pointer-events-none absolute top-1 left-17 hidden h-11 w-[calc(100%-4.25rem)] md:block" viewBox="0 0 200 40" preserveAspectRatio="none" aria-hidden="true"><path d="M1 29Q110 0 193 19" fill="none" stroke="#efe8c8" strokeWidth="2" strokeDasharray="7 5"/><path d="m185 11 10 8-12 5" fill="none" stroke="#efe8c8" strokeWidth="2"/></svg>
    <div>{children}</div>
  </li>;
}
function StepHeading({ children }: { children: ReactNode }) {
  return <h3 className="mb-2 text-lg font-extrabold">{children}</h3>;
}
function StepCopy({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed text-[#fff5df] sm:text-base">{children}</p>;
}
export const SetPiece = Object.assign(SetPieceLayout, { Position, Heading: StepHeading, Copy: StepCopy });

export function FeeCards() {
  return <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {fees.map((fee, index) => <li className="member-ticket grid min-h-49 grid-cols-[minmax(0,1fr)_2.15rem] border-2 border-[#a08a6e] bg-[#faeaca] text-[#35262b] sm:[&:nth-child(4n+2)]:rotate-[.6deg] sm:[&:nth-child(4n+3)]:-rotate-[.65deg]" key={fee.id}>
      <div className="relative px-4 pt-3 pb-4">
        <Crest className="art absolute top-3 right-3 h-9 w-8"/>
        <p className="pr-9 text-xs font-extrabold tracking-widest text-[#275774] uppercase">Ages {fee.ages}</p>
        <h3 className="min-h-13 pt-1 pr-8 font-extrabold">{fee.label}</h3>
        <p className="numerals my-2 text-5xl text-[#7a1e3a]">{price(fee.priceAud)}<span className="ml-1 font-sans text-xs font-extrabold">AUD</span></p>
        <EarlyBirdStamp amount={fee.priceAud}/>
        <ul className="list-disc space-y-0.5 pl-4 text-sm">{fee.includes.map(detail => <li key={detail}>{detail}</li>)}</ul>
      </div>
      <div className="relative grid place-items-center border-l-2 border-dashed border-[#ad8e73] bg-[#edcf9d] text-[#60283d]" aria-hidden="true">
        <span className="absolute top-2 left-1/2 size-2.5 -translate-x-1/2 rounded-full border border-[#9d7669] bg-bg"/>
        <span className="numerals text-lg whitespace-nowrap [writing-mode:vertical-rl]">MEMBER · {String(index + 1).padStart(2, '0')}</span>
      </div>
    </li>)}
  </ul>;
}
