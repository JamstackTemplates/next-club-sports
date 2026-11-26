import type { ReactNode } from 'react';
import { packages, sponsors, sponsorTiers } from '../content/sponsors';
import { teams } from '../content/teams';
import { price } from '../lib/club-calendar';
import { MiniScoreboard } from './programme-art';
import { SiteLink } from './site-link';

function Board({ children, index, community = false }: { children: ReactNode; index: number; community?: boolean }) {
  return <div className={`hoarding-board display grid min-h-20 place-items-center px-3 py-3 text-center text-sm sm:text-base ${community ? 'banner' : ''}`} data-ink={index % 5}>{children}</div>;
}
export function HoardingStrip({ children }: { children: ReactNode }) {
  return <section className="turf-field grass-top py-8 sm:py-10">
    <div className="wrap mb-5">
      <h2 className="display text-xl sm:text-3xl">{children}</h2>
    </div>
    <div className="hoarding-window overflow-x-auto pb-4">
      <ul className="hoarding-track flex w-max gap-3 px-4 [--track-width:145rem] focus-within:animate-none" aria-label="Club sponsors">
        {sponsors.map((sponsor, index) => <li key={sponsor.id} className="w-60"><Board index={index}>{sponsor.name}</Board></li>)}
        <li className="w-60"><Board index={2}><SiteLink className="underline" href="/sponsors/">Become a sponsor</SiteLink></Board></li>
      </ul>
    </div>
  </section>;
}

export function SponsorStand() {
  return <div className="space-y-7">
    {sponsorTiers.map((tier, tierIndex) => <section key={tier} className="border-t border-line pt-3">
      <h2 className="display mb-4 text-lg text-accent-ink sm:text-2xl">{tier === 'major' ? 'Major partner' : `${tier} partners`}</h2>
      <ul className={`grid justify-center gap-x-6 gap-y-5 ${tierIndex === 0 ? 'mx-auto max-w-3xl' : tierIndex === 1 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
        {sponsors.filter(sponsor => sponsor.tier === tier).map((sponsor, index) => <li key={sponsor.id}>
          {tier === 'major' && <div className="art h-8 border-b-4 border-[#29262a] bg-[#544049] [clip-path:polygon(6%_0,94%_0,100%_100%,0_100%)]"/>}
          <Board index={tierIndex + index} community={tier === 'community'}>
            <span className={tierIndex === 0 ? 'px-8 text-xl sm:text-4xl' : ''}>{sponsor.name}</span>
          </Board>
          {tier === 'major' && <div className="art grid grid-cols-[1fr_6rem_1fr] items-center gap-2 border-4 border-[#57434a] bg-[repeating-linear-gradient(0deg,#5f4e53_0_5px,#877278_5px_7px)] p-3 sm:grid-cols-[1fr_9rem_1fr]">
            <span/><MiniScoreboard/><span/>
          </div>}
          <div className="mt-4 text-sm text-muted">
            <p>{sponsor.blurb}</p>
            <p className="mt-1 font-extrabold text-sky-ink">Since {sponsor.since}{sponsor.supports && sponsor.supports !== 'club' && ` · ${teams.find(team => team.id === sponsor.supports)?.name}`}</p>
          </div>
        </li>)}
      </ul>
    </section>)}
  </div>;
}

export function SponsorshipPackages() {
  return <div className="grid border-y border-line lg:grid-cols-4">
    {packages.map((pkg, index) => <article key={pkg.id} className="border-b border-line p-4 last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0">
      <div className="art flex h-23 items-end border-b border-[#817d65] pb-2" aria-hidden="true">
        <div className="hoarding-board banner h-9" style={{ width: `${40+index*17}%`, height: `${35+index*8}px` }} data-ink={index}/>
      </div>
      <h3 className="mt-3 font-extrabold">{pkg.name}</h3>
      <p className="my-2 text-accent-ink"><strong className={pkg.priceAud === null ? 'font-bold' : 'numerals text-4xl'}>{pkg.priceAud === null ? 'Price on enquiry' : price(pkg.priceAud)}</strong>{pkg.priceAud !== null && <span className="ml-1.5 text-sm font-semibold text-muted">per season</span>}</p>
      <ul className="list-disc space-y-1 pl-4 text-sm text-muted">{pkg.includes.map(detail => <li key={detail}>{detail}</li>)}</ul>
    </article>)}
  </div>;
}
