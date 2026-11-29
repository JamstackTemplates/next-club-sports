import { business, isDemoClub } from '../content/business';
import { hasClubhouseHours } from '../content/season';
import { club } from '../content/club';
import { navigation } from '../content/navigation';
import { Crest, Scarf } from './club-art';
import { ClubhouseHours, GroundAddress, PublicContacts } from './clubhouse';
import { SiteLink } from './site-link';

export function SiteFooter() {
  return <footer className="turf-field halfway">
    <div className="art scarf-divider pointer-events-none absolute inset-x-0 top-0 h-8 overflow-hidden"><Scarf variant="band" className="h-13 w-full -translate-y-6"/></div>
    <div className={`wrap grid gap-7 pt-12 pb-6 sm:grid-cols-2 ${hasClubhouseHours ? 'lg:grid-cols-[1.2fr_1.1fr_1fr]' : ''} lg:gap-12`}>
      <div>
        <SiteLink href="/" className="mb-4 flex items-center gap-3"><Crest className="h-16 w-14 shrink-0"/><span className="display wrap-anywhere text-lg">{business.wordmark}</span></SiteLink>
        <GroundAddress/>
        {isDemoClub && <p className="mt-4 text-sm font-semibold">Proudly volunteer-run since {club.founded}</p>}
      </div>
      {hasClubhouseHours && <div className="max-w-sm"><ClubhouseHours/></div>}
      <div className="grid content-start gap-4">
        <PublicContacts/>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-4 gap-y-2 border-t border-[#fff4d6]/35 pt-3 text-sm font-bold">
          {navigation.map(({ href, label }) => <SiteLink key={href} href={href}>{label}</SiteLink>)}
        </nav>
      </div>
      {isDemoClub && <div className="border-t border-[#fff4d6]/35 pt-3 text-sm sm:col-span-2 lg:col-span-3">{business.name} is a fictitious club created for the Jamstacks gallery.</div>}
    </div>
  </footer>;
}
