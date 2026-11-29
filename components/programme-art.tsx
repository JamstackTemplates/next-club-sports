import { useId } from 'react';
import { business } from '../content/business';
import type { DemoGround } from '../content/club';
import { Crest, Scarf } from './club-art';

export function KitShirt({ number = 7, name = business.initials, variant = 'shirt', className }: {
  number?: number; name?: string; variant?: 'shirt' | 'netball' | 'walking'; className?: string;
}) {
  const id = useId();
  const bib = variant !== 'shirt';
  const shape = bib ? 'M49 53 71 48q14 31 28 0l23 5q-6 30 13 46l1 66q-55 12-107 0l3-66q18-16 17-46Z' : 'm48 55 21-7q14 17 32 0l22 7 30 39-29 20-8-12v65q-34 10-69 0v-65l-9 12-29-20Z';
  return <svg className={`art ${className ?? ''}`} viewBox="0 0 164 176" aria-hidden="true">
    <defs><pattern id={id} width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#221d25" opacity=".28"/></pattern></defs>
    <path d="M84 5q16 0 16 12t-16 13v12L44 61h79L84 42" fill="none" stroke="#322722" strokeWidth="5"/>
    <path d="M84 5q16 0 16 12t-16 13v12L44 61h79L84 42" fill="none" stroke="#d0a65e" strokeWidth="2.5"/>
    <path d={shape} fill="#a6465e" transform="translate(2 2)"/>
    <path d={shape} fill={variant==='walking' ? '#79b6d8' : '#7a1e3a'} stroke="#261e22" strokeWidth="2.4" strokeLinejoin="round"/>
    {!bib && <path d="m48 56-38 38 28 18 9-12Zm75 0 29 38-27 18-9-12Z" fill="#79b6d8" stroke="#261e22" strokeWidth="2"/>}
    <path d={bib ? 'M70 48q15 29 29 0l8 2q-21 49-45 1Z' : 'm69 48 7 5q11 7 21-2l5-3 6 2q-16 27-45 1Z'} fill="#f7ecd1" stroke="#261e22" strokeWidth="2"/>
    <path d={shape} fill={`url(#${id})`}/>
    <text x="83" y="130" textAnchor="middle" fontFamily="Jersey 10" fontSize="62" fill={variant==='netball' ? '#91cdef' : variant==='walking' ? '#402331' : '#fff0d4'}>{variant==='netball' ? 'C' : number}</text>
    {variant==='netball' && <text x="119" y="80" textAnchor="middle" fontFamily="Jersey 10" fontSize="19" fill="#fff0d4">{number}</text>}
    <path d="M46 137h75v15H46Z" fill="#f7ecd1" stroke="#382731" strokeWidth="1.25"/>
    <text x="83.5" y="147.5" textAnchor="middle" fontFamily="Libre Franklin Variable" textLength={name.length>12 ? 69 : undefined} lengthAdjust="spacingAndGlyphs" fontWeight="800" fontSize="7.6" fill="#37242c">{name.toUpperCase()}</text>
  </svg>;
}

export function TrophyCabinet() {
  const id = useId();
  return <svg className="art w-full" viewBox="0 0 480 366" aria-hidden="true">
    <defs><pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".8" fill="#2c2228" opacity=".35"/></pattern></defs>
    <path d="m54 31 361 4 12 289-385 6Z" fill="#7a1e3a" transform="translate(7 6)" opacity=".38"/>
    <g stroke="#2d2428" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M54 27h359l18 23H36Zm-8 23h374v273H46Zm-14 271h403v19H32Zm29 18h36v18H61Zm311 0h36v18h-36Z" fill="#9b6446"/>
      <path d="M65 65h336v245H65Z" fill="#6d453c"/><path d="M79 75h308v214H79Z" fill="#3e3031"/>
      <path d="M80 183h307v11H80Zm-1 107h308v10H79Z" fill="#a9704d"/>
      <path d="M88 74h294v215H88Z" fill={`url(#${id})`} stroke="none"/>
      <g fill="#d9ad54">
        <path d="M113 102h25v8h-17q1 31 27 29v8q-39-1-35-45Zm78 0h24q4 44-35 45v-8q25 1 27-29h-16Z"/>
        <path d="M132 93h64l-7 34q-3 19-21 24v14h17v13h-42v-13h16v-14q-19-6-24-24Z"/>
        <path d="M259 100q29 10 51 0v29q-4 29-25 42-25-10-26-41Z"/>
      </g>
      <path d="m136 98 44 0m-28 7 4 24m127-11 4 9 10 2-7 7 1 10-7-5-9 5 2-10-7-7 10-2Z" fill="#fff0ad" stroke="#99743f" strokeWidth="1.5"/>
      <path d="M115 206h107v8H115Z" fill="#cda66c"/><path d="m126 214 88 0-42 65Z" fill="#7a1e3a"/><path d="M131 220h74l-33 50Z" fill="none" stroke="#8ec5dd"/>
      <text x="169" y="239" fill="#ffe8a7" stroke="none" textAnchor="middle" fontFamily="Graduate" fontSize="11">{business.initials}</text>
      <path d="m287 202 17 51h10l14-51h-11l-9 31-9-31Z" fill="#7ab5d6"/><circle cx="309" cy="264" r="16" fill="#dca74f"/><circle cx="309" cy="264" r="11" fill="#f1cf7d"/>
      <path d="M65 60h167v252H65Zm170 0h166v252H235Z" fill="#9dd3e2" fillOpacity=".08" stroke="#986141"/>
      <path d="m80 142 47-69m-47 98 62-94m106 67 49-71m-49 101 65-95" stroke="#ddecdb" strokeWidth="4" opacity=".26" fill="none"/>
      <circle cx="218" cy="188" r="4" fill="#d6aa61"/><circle cx="248" cy="188" r="4" fill="#d6aa61"/>
    </g>
  </svg>;
}

export function GroundMap({ riversideGround }: { riversideGround: DemoGround }) {
  const id = useId();
  return <svg className="art block w-full" viewBox="0 0 760 440" role="img" aria-label={`Schematic map: the clubhouse is beside Pitch 1, Pitches 2 and 3 are along ${riversideGround.street}, and the ${riversideGround.courts} are near the ${riversideGround.ferryStop}.`}>
    <defs><pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".65" fill="#1d2d2c" opacity=".3"/></pattern></defs>
    <path d="M1 1h758v438H1Z" fill="#356748" stroke="#263633" strokeWidth="2"/>
    <path d="M0 0h145q14 68-7 116-30 73 43 132t27 192H0Z" fill="var(--art-river)" stroke="#1e393e" strokeWidth="3"/>
    <path d="M0 0h145q14 68-7 116-30 73 43 132t27 192H0Z" fill={`url(#${id})`}/>
    <path d="M166 0q14 76-10 128-24 53 46 116 75 62 26 196m465-438-25 227 16 213" fill="none" stroke="#e8d4a5" strokeWidth="13"/>
    <path d="M166 0q14 76-10 128-24 53 46 116 75 62 26 196m465-438-25 227 16 213" fill="none" stroke="#6f6955" strokeDasharray="6 6" strokeWidth="1"/>
    <path d="M50 32q30 70-3 105t24 100q41 55 14 126m-54-82q37 61 2 109" fill="none" stroke="#a6cfe3" strokeWidth="2"/>
    <g fontFamily="Graduate" fontSize="20" fill="#fff2d5" textAnchor="middle">
      <text x="67" y="237" transform="rotate(-90 67 237)" letterSpacing="2">{riversideGround.river.toUpperCase()}</text>
      <text x="701" y="180" transform="rotate(90 701 180)" fontSize="14">{riversideGround.street.toUpperCase()}</text>
      {[{ x: 272, y: 126, n: 1 }, { x: 485, y: 126, n: 2 }, { x: 305, y: 281, n: 3 }].map(({x,y,n}) => <g transform={`translate(${x} ${y})`} key={n}>
        <path d="M0 0h158v110H0Z" fill="#467952" stroke="#f9edc8" strokeWidth="2"/>
        <path d="M13 10h132v90H13Zm66 0v90M13 35h18v40H13m132-40h-18v40h18" fill="none" stroke="#deebce" strokeWidth="1.4"/>
        <circle cx="79" cy="55" r="21" fill="none" stroke="#deebce" strokeWidth="1.4"/>
        <rect x="28" y="43" width="102" height="24" rx="2" fill="#285737"/><text x="79" y="61">PITCH {n}</text>
      </g>)}
      <path d="M434 31h165v60H434Z" fill="#674351" stroke="#f9edc8" strokeWidth="2"/>
      <path d="M447 39h139v44H447Zm70 0v44" fill="none" stroke="#f9edc8" strokeWidth="1.5"/>
      <text x="513" y="69" fontSize="15" stroke="#674351" strokeWidth="5" paintOrder="stroke">{riversideGround.courts.toUpperCase()}</text>
      <path d="m108 51 79 26-5 19-80-26Z" fill="#e8d4a5" stroke="#263633" strokeWidth="2"/>
      <text x="271" y="62" fontSize="17">CITYCAT STOP</text><path d="M210 66 181 77" stroke="#fff2d5" strokeWidth="2"/>
      <path d="M228 240h104v34H228Z" fill="#7a1e3a" stroke="#f9edc8" strokeWidth="2"/><text x="280" y="262" fontSize="13">CLUBHOUSE</text>
      <path d="M554 289h94v61H554Z" fill="#304244" stroke="#f9edc8" strokeWidth="2"/><text x="601" y="327" fontSize="14">CAR PARK</text>
      <text x="730" y="40" fontSize="21">N</text><path d="m730 46-8 22 8-4 8 4Z" fill="#f9edc8"/>
    </g>
  </svg>;
}

export function MiniScoreboard() {
  return <svg className="art w-full" viewBox="0 0 180 110" aria-hidden="true">
    <g stroke="#2d2428" strokeWidth="2"><path d="M15 19h150v76H15Zm14 76h9v13h-9Zm113 0h9v13h-9Z" fill="#a57252"/><path d="M5 21 18 8h144l13 13Z" fill="#6c4142"/><path d="M24 28h132v58H24Zm64 0v58" fill="#29242a"/><path d="M31 58h49v21H31Zm69 0h49v21h-49Z" fill="#413737"/></g>
    <g fill="#f4e8cc" textAnchor="middle"><text x="56" y="49" fontFamily="Graduate" fontSize="11">HOME</text><text x="125" y="49" fontFamily="Graduate" fontSize="11">AWAY</text><text x="56" y="77" fontFamily="Jersey 10" fontSize="25">0</text><text x="125" y="77" fontFamily="Jersey 10" fontSize="25">0</text></g>
  </svg>;
}

export function MiniHoarding() {
  return <svg className="art w-full" viewBox="0 0 180 105" aria-hidden="true">
    <g stroke="#29222a" strokeWidth="2.4"><path d="M21 65h9v30h-9Zm129 0h9v30h-9Z" fill="#a57252"/><path d="M8 14h164v60H8Z" fill="#e6bf75"/><path d="M15 20h150v48H15Z" fill="#7a1e3a"/><path d="M3 94h174" stroke="#426a48" strokeWidth="5"/></g>
    <text x="90" y="51" textAnchor="middle" fill="#f6e7c6" fontFamily="Graduate" fontSize="15">{business.initials}</text>
  </svg>;
}

export function MiniTicket() {
  return <div className="art relative mx-auto grid w-full max-w-40 rotate-[-8deg] grid-cols-[minmax(0,1fr)_1rem] sm:grid-cols-[minmax(0,1fr)_2rem] border-2 border-[#4c3530] bg-[#f5dfb5] text-[#54273a] shadow-[4px_4px_0_#7a1e3a66]" aria-hidden="true">
    <Crest className="mx-auto my-1 h-10 w-full max-w-14 sm:h-16"/><span className="grid place-content-center border-l-2 border-dashed numerals text-base [writing-mode:vertical-rl] sm:text-xl">2027</span>
  </div>;
}

export function CanteenArt() {
  return <svg className="art w-full" viewBox="0 0 340 195" aria-hidden="true">
    <g stroke="#372831" strokeWidth="2.5" strokeLinejoin="round">
      <path d="M22 42h283v137H22Z" fill="var(--art-wall)"/><path d="M10 44 38 17h269l24 28Z" fill="#909c9c"/>
      <path d="M41 64h141v83H41Z" fill="#362b30"/><path d="M40 65h143l12 25H27Z" fill="#7a1e3a"/><path d="m48 65-8 25h19l7-25Zm43 0-3 25h19l1-25Zm42 0 3 25h19l-5-25Zm39 0 10 25h13l-12-25Z" fill="#f1e2c5" stroke="none"/>
      <path d="M32 142h159v10H32Z" fill="#8d4b4a"/><path d="M210 71h75v80h-75Z" fill="#755147"/><path d="M217 78h61v66h-61Z" fill="#2d443a"/>
      <path d="M227 110h42m-42 9h37m-37 9h29" stroke="#dedcc6" strokeWidth="1.6"/>
    </g>
    <text x="247" y="101" textAnchor="middle" fill="#f5e7ca" fontFamily="Graduate" fontSize="11">ROSTER</text>
    <text x="111" y="122" textAnchor="middle" fill="#f5e7ca" fontFamily="Graduate" fontSize="12">CANTEEN</text>
  </svg>;
}

export function LostBall() {
  return <div className="scarf-divider relative mx-auto max-w-4xl">
    <svg className="art block w-full" viewBox="0 0 800 396" aria-hidden="true">
      <path d="M0 0h800v396H0Z" fill="var(--art-sky)"/>
      <path d="M0 109q149-70 337-14t463 0v301H0Z" fill="var(--art-river)" stroke="#314546" strokeWidth="2"/>
      <path d="M0 88q177-41 332-3t468-1" fill="none" stroke="var(--art-tree)" strokeWidth="22"/>
      <g stroke="#ddecdf" strokeWidth="2" fill="none" opacity=".8"><ellipse cx="425" cy="202" rx="87" ry="16"/><ellipse cx="425" cy="201" rx="56" ry="10"/><path d="M15 147h120m35-5h89m339-28h132M14 230h188m403 17h143M85 267h228m196 4h133m-488 19h204"/></g>
      <g stroke="#29232c" strokeWidth="2.5" strokeLinejoin="round">
        <circle cx="416" cy="182" r="21" fill="#f7ecd2"/><path d="m408 173 13-3 8 10-11 10-13-5Zm13-3 3-8m5 18 8 1m-19 9 2 12m-15-17-9 2m12-14-6-5" fill="#32262c"/>
        <path d="M527 221q31-31 64-11 12-15 15-38 5-28 34-24 16 6 17 16-33-9-37 16-2 17 10 41-21 40-90 23l-23-11Z" fill="#f5ebd8"/>
        <path d="m644 157 91 23-90-6q-20-3-12-17Z" fill="#e4b977"/><circle cx="641" cy="157" r="2.5" fill="#29232c"/><path d="M532 224q44-24 78 9-49 15-78-9Z" fill="#5e5c69"/>
      </g>
      <path d="M0 340q202-53 800-70v126H0Z" fill="#406747"/><path d="M0 315q389-17 800-39v23Q429 330 0 340Zm0 52q493-35 800-43v20Q499 350 0 388Z" fill="var(--art-fence)" stroke="#322730" strokeWidth="2.5"/>
      <path d="m99 306 11-9 11 6v88h-22Zm575-21 11-12 12 7v105h-23Z" fill="var(--art-fence)" stroke="#322730" strokeWidth="2.5"/>
      <text x="283" y="255" transform="rotate(-9 283 255)" fill="#fff1d6" fontFamily="Graduate" fontSize="20">LOST BALL</text><path d="m382 230 19-20m-13 1 14-3-1 14" fill="none" stroke="#fff1d6" strokeWidth="2"/>
    </svg>
    <Scarf variant="tangle" className="absolute right-[5%] bottom-0 w-[72%]"/>
  </div>;
}
