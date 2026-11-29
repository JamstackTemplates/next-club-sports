import type { CSSProperties, ReactNode } from 'react';
import { asset } from '../lib/paths';
import { Crest } from './club-art';
import { SiteLink } from './site-link';

type Copy = { children: ReactNode };

/**
 * The matchday-programme cover: a full-bleed screenprint behind the headline.
 * Only the illustration for the active theme is downloaded, because each is a CSS background
 * chosen by the theme rules in app/tailwind.input.css (.hero-art).
 */
const heroArtwork = {
  '--hero-light-image': `url("${asset('/hero-light.webp')}")`,
  '--hero-dark-image': `url("${asset('/hero-dark.webp')}")`,
} as CSSProperties;

function HeroLayout({ children }: Copy) {
  return <section className="hero-frame" style={heroArtwork} aria-labelledby="hero-heading">
    <div aria-hidden="true" className="hero-art print-hide"/>
    <div className="hero-copy wrap">
      <div className="hero-panel">
        <Crest className="mb-3 h-17 w-16 drop-shadow-[0_4px_0_#1f1a1c22] sm:mb-4 sm:h-24 sm:w-23"/>
        {children}
      </div>
    </div>
  </section>;
}
function Kicker({ children }: Copy) {
  return <p className="hero-kicker mb-3 text-xs font-extrabold tracking-[.12em] uppercase sm:text-sm">{children}</p>;
}
function Heading({ children }: { children: string }) {
  return <>
    <h1 id="hero-heading" className={`hero-title display text-accent-ink ${children.length > 32 ? 'hero-title-long' : ''}`}>{children}</h1>
    <span aria-hidden="true" className="scarf-stripe mt-4 sm:mt-5"/>
  </>;
}
function Lead({ children }: Copy) {
  return <p className="hero-lead mt-4 max-w-xl text-base leading-snug font-semibold sm:mt-5 sm:text-xl">{children}</p>;
}
function Actions({ children }: Copy) {
  return <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">{children}</div>;
}
function Register({ children }: Copy) {
  return <SiteLink href="/join/" className="button button-lg">{children}</SiteLink>;
}
function Fixtures({ children }: Copy) {
  return <SiteLink href="/fixtures/" className="button button-quiet button-lg">{children}</SiteLink>;
}
export const Hero = Object.assign(HeroLayout, { Kicker, Heading, Lead, Actions, Register, Fixtures });
