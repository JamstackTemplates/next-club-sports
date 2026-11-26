import type { ReactNode } from 'react';
import { ArtIcon } from './club-art';

function KitBagLayout({ children }: { children: ReactNode }) {
  return <div className="relative overflow-hidden border-4 border-[#34232c] bg-[#412d39] px-4 py-6 text-[#f8ecd4] shadow-[6px_6px_0_#7a1e3a55] sm:px-6">
    <div className="pointer-events-none absolute inset-2 rounded-2xl border border-dashed border-[#e2cbb6]/55" aria-hidden="true"/>
    <ul className="relative grid grid-cols-2 gap-3 sm:grid-cols-5">{children}</ul>
  </div>;
}
function Item({ icon, children }: { icon: 'boot' | 'shin' | 'bottle' | 'socks' | 'hat'; children: ReactNode }) {
  return <li className="grid justify-items-center gap-2 p-2 text-center text-sm font-bold">
    <ArtIcon name={icon} className="art size-11 -rotate-8 text-[#9ccde3] sm:size-14"/>{children}
  </li>;
}
export const KitBag = Object.assign(KitBagLayout, { Item });
