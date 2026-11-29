import { useId, type ReactNode } from 'react';
import { business, isDemoClub } from '../content/business';
import { club } from '../content/club';

export function Crest({ small = false, className }: { small?: boolean; className?: string }) {
  return <svg viewBox={small ? '0 0 84 92' : '0 0 100 111'} aria-hidden="true" className={className}>
    <g transform={small ? 'translate(-8 -3)' : undefined} stroke="#261e22" strokeWidth="2.3" strokeLinejoin="round">
      <path d="M15 9 50 4 85 9v40c0 24-13 38-35 46-22-8-35-22-35-46Z" fill="#f7ecd2"/>
      <path d="m20 14 30-5 30 5v35c0 20-11 33-30 40-19-7-30-20-30-40Z" fill="#7a1e3a"/>
      <path d="M20 46c13-3 18 6 30 5 11-1 17-9 30-7v12c-12-2-19 6-30 7-12 1-17-7-28-5Z" fill={small ? '#f7ecd2' : '#77bada'}/>
      <text x="50" y="40" textAnchor="middle" fill="#f7ecd2" stroke="none" fontFamily="Graduate" fontSize="25">{business.initials}</text>
      <circle cx="50" cy="73" r="9" fill="#f7ecd2"/>
      <path d="m50 69 4 2-1 5h-6l-1-5Zm0 0v-5m4 7 5-1m-6 6 2 4m-8-4-3 3m2-8-5-1" fill="#261e22" strokeWidth="1.2"/>
      {!small && <><path d="m6 87 15-3 5 7h48l5-7 15 3-7 7 7 7-19 1-2-5H27l-2 5-19-1 7-7Z" fill="#e6c585"/><path d="M17 87q33 9 66 0v14q-33 9-66 0Z" fill="#fbedd0"/><text x="50" y="99" textAnchor="middle" fill="#261e22" stroke="none" fontFamily="Graduate" fontSize="8">{isDemoClub ? `EST. ${club.founded}` : business.initials}</text></>}
    </g>
  </svg>;
}

type ScarfVariant = 'drape' | 'band' | 'hang' | 'tangle';

export function Scarf({ variant, className }: { variant: ScarfVariant; className?: string }) {
  const id = useId();
  const wide = variant === 'band';
  const upright = variant === 'hang';
  const path = {
    drape: 'M32 28Q227 66 409 43Q570 27 707 10L720 74Q527 98 366 101Q197 106 24 70Z',
    band: 'M0 11Q370 0 740 11v64Q370 65 0 75Z',
    hang: 'M34 16Q71 29 107 17l13 231q-38 14-80 1Z',
    tangle: 'M29 46Q187 3 311 54Q411 100 490 43Q593-16 708 26l-9 55Q589 40 506 98Q415 151 272 98Q151 54 43 109Z',
  }[variant];
  return <svg className={`art scarf-motion ${wide ? 'scarf-reveal' : ''} ${className ?? ''}`} viewBox={upright ? '0 0 150 282' : '0 0 744 132'} preserveAspectRatio={wide ? 'none' : 'xMidYMid meet'} aria-hidden="true">
    <defs>
      <clipPath id={id}><path d={path}/></clipPath>
      <pattern id={id+'knit'} width="7" height="8" patternUnits="userSpaceOnUse"><path d="m1 1 2.5 5L6 1M2 1l1.5 3L5 1" fill="none" stroke="#f9ecd3" opacity=".35" strokeWidth=".8" strokeLinecap="round"/></pattern>
    </defs>
    <g className="scarf-tassels" strokeWidth={wide ? 2 : 2.6} strokeLinecap="round">
      {Array.from({ length: upright ? 21 : wide ? 100 : 24 }, (_, i) => {
        const x = upright ? 42+i*3.7 : wide ? 2+i*7.45 : i < 12 ? 25+i*3.2 : 678+(i-12)*3.6;
        const y = upright ? 245+(i%5) : wide ? 72 : i < 12 ? 67+i*.7 : 79-(i-12)*.42;
        const tangleY = variant === 'tangle' ? y+(i < 12 ? 33 : 0) : y;
        return <path key={i} d={`M${x} ${tangleY}q${i % 3 - 1} 9 ${i%2 ? 5 : -3} ${13+i%6}`} stroke={i%4===0 ? '#7bb9d7' : i%4===1 ? '#f3e4c4' : '#852d49'} fill="none"/>;
      })}
    </g>
    <path d={path} fill="#7a1e3a" stroke="#2b2025" strokeWidth="3"/>
    <g clipPath={`url(#${id})`}>
      {upright ? <path d="M19 44h120v35H19zm0 147h120v35H19z" fill="#80bcdf"/> : <path d="M65 0h49v133H65zm56 0h14v133h-14zm475 0h14v133h-14zm21 0h52v133h-52z" fill="#80bcdf"/>}
      <path d={upright ? 'M0 77h142v7H0zm0 108h142v7H0z' : 'M111 0h9v130h-9zm499 0h9v130h-9z'} fill="#f7e8c8"/>
      <text x={upright ? 75 : 372} y={upright ? 119 : wide ? 52 : variant === 'tangle' ? 78 : 82} transform={upright ? 'rotate(85 75 119)' : variant === 'tangle' ? 'rotate(8 372 78)' : undefined} fill="#fff0d2" fontFamily="Graduate" fontSize={upright ? 11 : wide ? 20 : 31} letterSpacing={upright ? 1 : 4} textAnchor="middle" textLength={business.wordmark.length > 18 ? (upright ? 145 : 430) : undefined} lengthAdjust="spacingAndGlyphs">{business.wordmark.toUpperCase()}</text>
      <path d={path} fill={`url(#${id}knit)`}/>
    </g>
  </svg>;
}

export function ScarfBand() {
  return <div className="art scarf-divider h-15 overflow-hidden bg-[#70263e] sm:h-19"><Scarf variant="band" className="h-[140%] w-full -translate-y-2"/></div>;
}

export function ArtIcon({ name, className }: { name: keyof typeof iconPaths; className?: string }) {
  return <svg viewBox="0 0 28 28" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{iconPaths[name]}</svg>;
}

const iconPaths = {
  football: <><circle cx="14" cy="14" r="11"/><path d="m14 9 5 4-2 6h-6l-2-6Zm0 0V3m5 10 5-3m-7 9 3 5m-9-5-3 5m1-11-5-3"/></>,
  netball: <><circle cx="14" cy="14" r="11"/><path d="M5 8q10 2 17 14M4 17Q13 8 21 6M14 3q-6 11 1 22M25 12q-7 3-11 13"/></>,
  whistle: <path d="M3 8h17l5 3v4h-6a8 8 0 1 1-16-2Zm5 7a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm12-4h5"/>,
  boot: <path d="M4 5h10l1 7 8 5 2 4H3l1-6Zm0 16v3m6-3v3m7-3v3m6-3v3M9 10h5m-3 4h6"/>,
  shin: <path d="M7 4q7-3 14 0v12q-2 6-7 10-5-3-7-10Zm4 3v9m6-9v9"/>,
  bottle: <path d="M10 3h8v5l3 4v12H7V12l3-4Zm0 5h8M7 14h14m-14 6h14m-10-17V1h6v2"/>,
  socks: <path d="M9 3h12v16l-2 5H5q-4-4 1-6l3-2Zm0 4h12m-12 4h12"/>,
  hat: <path d="M6 16V9q8-9 16 0v7m-19 0h21q3 0 2 4H2q-1-3 1-4Zm9-1V6m5 9V6"/>,
  stopwatch: <><circle cx="14" cy="16" r="10"/><path d="M14 16v-5m-2-9h4m-2 0v4m7 2 2-2"/></>,
  cone: <path d="M3 21h22v4H3Zm4 0 5-17h4l5 17ZM9 15h10m-8-5h6"/>,
  trophy: <path d="M7 4h14v7q0 7-7 8-7-1-7-8Zm0 3H3v4q0 5 6 5m12-9h4v4q0 5-6 5m-5 3v5m-6 1h12"/>,
  calendar: <path d="M4 6h20v18H4Zm0 6h20M9 3v6m10-6v6m-10 8h3m4 0h3"/>,
  pin: <><path d="M14 26S5 15 5 10a9 9 0 1 1 18 0c0 5-9 16-9 16Z"/><circle cx="14" cy="10" r="3"/></>,
  home: <path d="m13 4-9 10 9 10M4 14h22"/>,
  away: <path d="m15 4 9 10-9 10m9-10H2"/>,
  ferry: <path d="M2 16h24l-4 6H7Zm5-1V8h13v7M10 8V4h7v4M9 12h2m5 0h2M2 25q3-2 6 0t6 0 6 0 6 0"/>,
} satisfies Record<string, ReactNode>;
