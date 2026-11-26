import type { ReactNode } from 'react';
import { business } from '../content/business';
import { ground } from '../content/club';
import { clubhouse } from '../content/season';
import { calendarDate } from '../lib/club-calendar';
import { mapDirectionsUrl } from '../lib/maps';
import { ArtIcon } from './club-art';
import { ClubhouseStatus } from './live-status';
import { GroundMap } from './programme-art';
import { PinnedNote } from './programme';

export function GroundAddress() {
  return <address className="not-italic"><strong>{ground.name}</strong><br/>{ground.locality} {ground.region} {ground.postcode}</address>;
}
export function PublicContacts() {
  return <ul className="space-y-1.5 font-semibold">
    <li><a className="underline wrap-anywhere" href={`mailto:${business.email}`}>{business.email}</a></li>
    <li><a className="underline" href={`tel:${business.internationalPhone}`}>{business.phone}</a></li>
  </ul>;
}
export function ClubhouseHours({ live = false }: { live?: boolean }) {
  const format = (date: string) => calendarDate(date, { day: 'numeric', month: 'short' });
  const endYear = clubhouse.closes.slice(0, 4);
  const start = clubhouse.opens.slice(0, 4) === endYear ? format(clubhouse.opens) : `${format(clubhouse.opens)} ${clubhouse.opens.slice(0, 4)}`;
  return <div>
    <p className="text-sm font-extrabold">Clubhouse hours during the season<br/>({start} – {format(clubhouse.closes)} {endYear})</p>
    {live && <ClubhouseStatus/>}
    <table className="mt-2 w-full text-sm">
      <tbody>{clubhouse.hours.map(day => <tr key={day.day} className="border-b border-current/20">
        <th scope="row" className="py-0.5 text-left font-semibold">{day.day}</th>
        <td className="py-0.5 text-right">{day.opens ? `${day.opens}–${day.closes}` : 'Closed'}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}
export function GroundDirections({ children, overlap = false }: { children: ReactNode; overlap?: boolean }) {
  return <div className={overlap ? 'relative lg:pb-5' : 'grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]'}>
    <div className={overlap ? 'border-2 border-line lg:mr-36' : 'border-2 border-line'}><GroundMap/></div>
    <div className={overlap ? 'relative mx-2 -mt-3 sm:mx-7 lg:absolute lg:right-0 lg:bottom-0 lg:mx-0 lg:w-84' : ''}>
      <PinnedNote>
        <GroundAddress/>
        <div className="my-3 text-sm">{children}</div>
        <p className="mb-3 flex items-center gap-2 text-sm"><ArtIcon name="ferry" className="size-6 shrink-0"/>CityCat · {ground.cityCat}</p>
        <a className="text-link mb-4 inline-block text-sm font-bold" href={mapDirectionsUrl(ground.mapAddress)}>Directions to Orleigh Park</a>
        <ClubhouseHours live/>
      </PinnedNote>
    </div>
  </div>;
}
