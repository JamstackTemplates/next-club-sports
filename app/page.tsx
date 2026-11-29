import { Hero } from '../components/hero';
import { GroundDirections, hasGroundDetails } from '../components/clubhouse';
import { DivisionBoard } from '../components/division-board';
import { ComingFixtures, NextMatch } from '../components/fixture-programme';
import { HoardingStrip } from '../components/hoardings';
import { RegistrationStatus } from '../components/live-status';
import { ScarfBand } from '../components/club-art';
import { TrophyCabinet } from '../components/programme-art';
import { Heading, ProgrammeLink, RuleHeading, Section } from '../components/programme';
import { SeasonTape } from '../components/season-tape';
import { business, headline, introduction, isDemoClub } from '../content/business';
import { club, ground, honours } from '../content/club';
import { pageMetadata } from '../lib/metadata';

export const metadata = { ...pageMetadata('/', business.name, business.description), title: { absolute: business.name } };

export default function HomePage() {
  return <>
    <Hero>
      <Hero.Kicker>{[business.wordmark, ground.venue, isDemoClub && `Est. ${club.founded}`].filter(Boolean).join(' · ')}</Hero.Kicker>
      <Hero.Heading>{headline}</Hero.Heading>
      <Hero.Lead>{introduction}</Hero.Lead>
      <Hero.Actions><Hero.Register>Register for 2027</Hero.Register><Hero.Fixtures>See fixtures</Hero.Fixtures></Hero.Actions>
    </Hero>
    <NextMatch>Next match</NextMatch>
    <div className="chalk-deco overflow-x-clip"><Section>
      <RuleHeading number="03">Find your division</RuleHeading>
      <DivisionBoard><p className="font-semibold text-muted">Football and netball, from Junior Football to Walking Football. Pick a division to see teams, training times and available spots.</p></DivisionBoard>
    </Section></div>
    <ScarfBand/>
    <section className="knit-field text-[#fff4df]">
      <div className="wrap py-9 sm:py-12">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Heading>Road to kick-off</Heading><RegistrationStatus className="border-[#f7ead0]/55"/>
        </div>
        <SeasonTape horizontal/>
      </div>
    </section>
    <div className="chalk-deco chalk-deco-left overflow-x-clip"><Section>
      <RuleHeading number="05">In the programme</RuleHeading>
      <ComingFixtures staticTitle="Season fixtures">Coming up</ComingFixtures>
      <div className="mt-5"><ProgrammeLink href="/fixtures/">Read the full fixture list</ProgrammeLink></div>
    </Section></div>
    <div className="perforated relative bg-surface py-4">
      <Section className="grid items-center gap-5 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
        <div className="mx-auto w-full max-w-md lg:-ml-4 lg:-translate-y-10"><TrophyCabinet/></div>
        <div>
          <RuleHeading number="06">In the cabinet</RuleHeading>
          {isDemoClub && <p className="mb-5 first-letter:float-left first-letter:mr-1.5 first-letter:font-display first-letter:text-5xl first-letter:leading-none first-letter:text-accent-ink">{business.wordmark} began in {club.founded}, when neighbours rebuilt the riverside reserve after that summer’s floods. The first match kicked off on Pitch 1, the only pitch back then. The club has been run by volunteers ever since.</p>}
          <ol className="border-t border-gold">
            {honours.filter(honour => isDemoClub || honour.id !== 'founded-1974').map(honour => <li key={honour.id} className="grid grid-cols-[4rem_1fr] gap-3 border-b border-gold/55 py-2.5 sm:grid-cols-[5rem_1fr]">
              <span className="numerals text-3xl text-accent-ink sm:text-4xl">{honour.year}</span>
              <div><p className="font-extrabold">{honour.title}</p>{honour.detail && <p className="text-sm text-muted">{honour.detail}</p>}</div>
            </li>)}
          </ol>
        </div>
      </Section>
    </div>
    <HoardingStrip>Along the touchline</HoardingStrip>
    <ScarfBand/>
    {hasGroundDetails && <div className="bunting"><Section className="pt-16 sm:pt-20">
      <RuleHeading number="08">At the clubhouse</RuleHeading>
      <GroundDirections overlap>{ground.demo && <>The clubhouse and canteen are beside Pitch 1. Netball plays at the {ground.demo.courts} at the northern end.</>}</GroundDirections>
    </Section></div>}
  </>;
}
