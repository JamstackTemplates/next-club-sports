import type { ReactNode } from 'react';
import { SiteLink } from './site-link';

type Copy = { children: ReactNode };
export function Section({ children, id, className = '' }: Copy & { id?: string; className?: string }) {
  return <section id={id} className={`wrap py-12 sm:py-17 ${className}`}>{children}</section>;
}
export function RuleHeading({ number, children }: Copy & { number?: string }) {
  return <div className="rule-heading mb-6 flex items-start justify-between gap-3 pt-5 pb-3 sm:mb-8 sm:pt-6">
    <h2 className="display text-[clamp(1.5rem,3.8vw,3rem)]">{children}</h2>
    {number && <span className="page-tab numerals -mt-6 shrink-0 px-2.5 pt-1.5 pb-4 text-2xl sm:-mt-7 sm:text-3xl" aria-hidden="true">No. {number}</span>}
  </div>;
}
export function Heading({ children }: Copy) {
  return <h2 className="display text-[clamp(1.45rem,3.5vw,2.75rem)]">{children}</h2>;
}
export function Standfirst({ children }: Copy) {
  return <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{children}</p>;
}
export function ProgrammeLink({ href, children, primary = false }: Copy & { href: string; primary?: boolean }) {
  return <SiteLink href={href} className={primary ? 'button mt-5' : 'text-link font-bold'}>{children}</SiteLink>;
}
export function PinnedNote({ children }: Copy) {
  return <div className="notice-paper border border-line px-5 pt-7 pb-5 sm:px-7">{children}</div>;
}
export function ClosingCall({ children, art }: Copy & { art?: ReactNode }) {
  return <section className="knit-field text-[#fff4dd]">
    <div className="wrap flex min-h-46 items-center justify-between gap-5 py-8 sm:py-12">
      <div>{children}</div>{art && <div className="scarf-divider w-20 shrink-0 self-start sm:w-28">{art}</div>}
    </div>
  </section>;
}
export function ClosingLink({ href, children }: Copy & { href: string }) {
  return <SiteLink className="button button-quiet mt-5 border-transparent bg-[#fff2d8] text-[#7a1e3a]" href={href}>{children}</SiteLink>;
}
