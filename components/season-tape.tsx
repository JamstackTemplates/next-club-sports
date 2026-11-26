import { keyDates } from '../content/season';
import { calendarDate } from '../lib/club-calendar';

export function SeasonTape({ horizontal = false }: { horizontal?: boolean }) {
  return <ol tabIndex={horizontal ? 0 : undefined} aria-label={horizontal ? "Season key dates" : undefined} className={horizontal
    ? 'grid snap-x grid-flow-col auto-cols-[minmax(10.5rem,1fr)] overflow-x-auto overscroll-x-contain border-y border-[#f7ead0]/55 xl:auto-cols-fr'
    : 'border-t border-line'}>
    {keyDates.map(({ id, date, label, detail }) => <li key={id}
      className={horizontal
        ? 'snap-start border-r border-[#f7ead0]/40 px-3 py-4 last:border-r-0 sm:px-4'
        : 'grid grid-cols-[5.25rem_minmax(0,1fr)] items-center gap-4 border-b border-line py-3 sm:grid-cols-[7rem_minmax(0,1fr)]'}>
      <time dateTime={date} className={`flex flex-col ${horizontal ? 'text-[#f3d4a1]' : 'border-r border-dashed border-line text-accent-ink'}`}>
        <span className="numerals text-5xl sm:text-6xl">{Number(date.slice(-2))}</span>
        <span className="text-sm font-extrabold tracking-widest uppercase">{calendarDate(date, { month: 'short' })}</span>
      </time>
      <div className={horizontal ? 'mt-3' : ''}>
        <p className="font-extrabold">{label}</p>
        <p className={`mt-0.5 text-sm ${horizontal ? 'text-[#fbefdf]' : 'text-muted'}`}>{detail}</p>
      </div>
    </li>)}
  </ol>;
}
