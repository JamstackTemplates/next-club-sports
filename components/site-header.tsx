'use client';

import { useRef } from 'react';
import { DarkModeToggle } from 'jamstacks';
import { business } from '../content/business';
import { Crest } from './club-art';
import { SiteLink } from './site-link';

import { navigation } from '../content/navigation';

function NavLinks({ close }: { close?: () => void }) {
  return navigation.map(({ href, label }) => <SiteLink key={href} href={href} markCurrent="page"
    onClick={close} className={href === '/join/' ? 'button px-5 uppercase' : 'py-2 hover:text-accent-ink'}>{label}</SiteLink>);
}

export function SiteHeader() {
  const disclosure = useRef<HTMLDetailsElement>(null);
  return <header className="masthead border-b border-line bg-surface">
    <div className="mast-knit h-1.5 bg-[#7a1e3a]" aria-hidden="true"/>
    <div className="wrap relative flex min-h-17 items-center justify-between gap-2 sm:min-h-20">
      <SiteLink href="/" aria-label={`${business.name} home`} markCurrent="page" className="flex min-w-0 items-center gap-2 no-underline hover:no-underline sm:gap-3">
        <Crest small className="h-10 w-9 shrink-0 sm:h-11 sm:w-10"/>
        <span className="display text-[.89rem] wrap-anywhere text-accent-ink sm:text-xl">{business.wordmark}</span>
      </SiteLink>
      <div className="flex shrink-0 items-center gap-2 lg:gap-7">
        <nav aria-label="Main" className="hidden items-center gap-5 text-sm font-extrabold tracking-wide uppercase lg:flex xl:gap-8"><NavLinks/></nav>
        <div className="print-hide flex items-center"><DarkModeToggle/></div>
        <details ref={disclosure} className="lg:hidden" onKeyDown={event => {
          if (event.key === 'Escape' && disclosure.current?.open) {
            disclosure.current.open = false;
            disclosure.current.querySelector('summary')?.focus();
          }
        }}>
          <summary className="flex min-h-10 cursor-pointer list-none items-center gap-1.5 px-1 text-xs font-extrabold uppercase [&::-webkit-details-marker]:hidden">
            <span>Menu</span><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M1 3h12M1 7h12M1 11h12" stroke="currentColor" strokeWidth="1.7"/></svg>
          </summary>
          <nav aria-label="Main" className="absolute top-full right-0 z-20 grid w-50 gap-1 border border-line bg-surface px-4 py-3 text-sm font-extrabold uppercase shadow-lg">
            <NavLinks close={() => { if (disclosure.current) disclosure.current.open = false; }}/>
          </nav>
        </details>
      </div>
    </div>
  </header>;
}
