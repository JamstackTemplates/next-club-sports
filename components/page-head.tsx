import type { ReactNode } from 'react';
import { Crest } from './club-art';

function PageHeadLayout({ number, art, children }: { number: string; art: ReactNode; children: ReactNode }) {
  return <div className="bunting chalk-deco overflow-x-clip [--deco-top:3.5rem]"><header className="wrap pt-12 pb-7 sm:pt-15 sm:pb-10">
    <div className="mb-3 flex items-center gap-2 text-accent-ink">
      <Crest small className="h-7 w-6"/>
      <span className="numerals text-2xl">No. {number}</span>
    </div>
    <div className="double-rule grid grid-cols-[minmax(0,1fr)_4rem] items-center gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_9rem] sm:gap-8 sm:py-7 lg:grid-cols-[minmax(0,1fr)_11rem]">
      <div>{children}</div>
      <div className="print-hide">{art}</div>
    </div>
  </header></div>;
}
function Title({ children }: { children: ReactNode }) {
  return <h1 className="display text-[clamp(1.65rem,5.2vw,4.8rem)] text-accent-ink">{children}</h1>;
}
function Introduction({ children }: { children: ReactNode }) {
  return <p className="mt-3 max-w-3xl text-muted sm:text-lg">{children}</p>;
}

export const PageHead = Object.assign(PageHeadLayout, { Title, Introduction });
