import type { ReactNode } from 'react';
import { business } from '../content/business';
import { ground } from '../content/club';
import { clubhouse, hasClubhouseHours } from '../content/season';
import { calendarDate } from '../lib/club-calendar';
import { mapDirectionsUrl } from '../lib/maps';
import { ArtIcon } from './club-art';
import { GoogleMap } from './google-map';
import { ClubhouseStatus } from './live-status';
import { GroundMap } from './programme-art';
import { PinnedNote } from './programme';

export const hasGroundDetails = Boolean(ground.mapAddress || hasClubhouseHours);

export function GroundAddress() {
  if (!ground.mapAddress) return null;
  return <address className="not-italic wrap-anywhere">
    {ground.venue && <strong className="block">{ground.venue}</strong>}
    {ground.streetAddress && <span className="block">{ground.streetAddress}</span>}
    {ground.townLine && <span className="block">{ground.townLine}</span>}
    {ground.country && <span className="block">{ground.country}</span>}
  </address>;
}
export function PublicContacts() {
  return <ul className="space-y-1.5 font-semibold">
    <li><a className="underline wrap-anywhere" href={`mailto:${business.email}`}>{business.email}</a></li>
    {business.phone && <li><a className="underline" href={`tel:${business.telephone}`}>{business.phone}</a></li>}
  </ul>;
}
export function ClubhouseHours({ live = false }: { live?: boolean }) {
  if (!hasClubhouseHours) return null;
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
  const overlapNote = overlap && ground.demo;
  const map = ground.demo ? <GroundMap riversideGround={ground.demo}/> : ground.mapAddress && <GoogleMap address={ground.mapAddress} title={ground.venue || 'Club ground map'}/>;
  return <div className={overlapNote ? 'relative lg:pb-5' : map ? 'grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]' : 'max-w-md'}>
    {map && <div className={overlapNote ? 'border-2 border-line lg:mr-36' : 'border-2 border-line'}>{map}</div>}
    <div className={overlapNote ? 'relative mx-2 -mt-3 sm:mx-7 lg:absolute lg:right-0 lg:bottom-0 lg:mx-0 lg:w-84' : ''}>
      <PinnedNote>
        <GroundAddress/>
        {children && <div className="my-3 text-sm">{children}</div>}
        {ground.demo && <p className="mb-3 flex items-center gap-2 text-sm"><ArtIcon name="ferry" className="size-6 shrink-0"/>CityCat · {ground.demo.ferryStop}</p>}
        {ground.mapAddress && <a className="text-link my-3 inline-block text-sm font-bold" href={mapDirectionsUrl(ground.mapAddress)}>Get directions</a>}
        <ClubhouseHours live/>
      </PinnedNote>
    </div>
  </div>;
}
