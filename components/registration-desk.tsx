import type { ReactNode } from 'react';
import { PinnedNote } from './programme';

export function RegistrationDesk({ children }: { children: ReactNode }) {
  return <div className="wrap grid items-start gap-6 pb-13 lg:grid-cols-[1.25fr_1fr] lg:gap-10">{children}</div>;
}
export function RegistrationHatch({ children }: { children: ReactNode }) {
  return <section aria-labelledby="hatch-title" className="border-4 border-[#765443] bg-surface shadow-[5px_6px_0_#59353a33]">
    <div className="awning art h-9 border-b-2 border-[#765443] sm:h-13" aria-hidden="true"/>
    <div className="space-y-4 border-b-8 border-[#8e5c4e] px-4 py-6 sm:px-7 sm:py-9">{children}</div>
  </section>;
}
export function DeskHeading({ children }: { children: ReactNode }) {
  return <h2 id="hatch-title" className="display text-xl text-accent-ink sm:text-3xl">{children}</h2>;
}
export function DeskNotice({ children }: { children: ReactNode }) {
  return <aside aria-label="Club contact details"><PinnedNote>{children}</PinnedNote></aside>;
}
