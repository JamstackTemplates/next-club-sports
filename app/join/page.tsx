import { ScarfBand } from '../../components/club-art';
import { RegistrationStatus } from '../../components/live-status';
import { FeeCards, SetPiece } from '../../components/membership';
import { PageHead } from '../../components/page-head';
import { CanteenArt, MiniTicket } from '../../components/programme-art';
import { ClosingCall, ClosingLink, Heading, PinnedNote, ProgrammeLink, RuleHeading, Section, Standfirst } from '../../components/programme';
import { SeasonTape } from '../../components/season-tape';
import { discounts } from '../../content/season';
import { calendarDate, earlyBirdDeadline, price } from '../../lib/club-calendar';
import { business } from '../../content/business';
import { ground } from '../../content/club';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/join/', 'Join for 2027', `Find your team, see 2027 fees and come-and-try dates, and send a ${business.wordmark} registration enquiry.`);

export default function JoinPage() {
  return <>
    <PageHead number="03" art={<MiniTicket/>}>
      <PageHead.Title>Join the club for 2027</PageHead.Title>
      <PageHead.Introduction>Find your team, come down to {ground.venue || 'the club'} and say hello to the registrar.</PageHead.Introduction>
      <div className="mt-3 text-accent-ink"><RegistrationStatus className="border-current"/></div>
    </PageHead>
    <section className="wrap pb-10">
      <RuleHeading>Three steps to the pitch</RuleHeading>
      <SetPiece>
        <SetPiece.Position number={1}>
          <SetPiece.Heading>Find your team</SetPiece.Heading>
          <SetPiece.Copy>Check <a className="underline font-bold" href="#join-dates">key dates</a> and browse <ProgrammeLink href="/teams/">teams and divisions</ProgrammeLink> for age groups, training nights and open spots.</SetPiece.Copy>
        </SetPiece.Position>
        <SetPiece.Position number={2}>
          <SetPiece.Heading>Come along{ground.venue && ` to ${ground.venue}`}</SetPiece.Heading>
          <SetPiece.Copy>Try a come-and-try day or attend grading for youth and seniors. Bring boots and water.</SetPiece.Copy>
        </SetPiece.Position>
        <SetPiece.Position number={3}>
          <SetPiece.Heading>Send a registration enquiry</SetPiece.Heading>
          <SetPiece.Copy>The registrar replies with the registration link and payment details. Your registration and team place are only confirmed when the registrar replies.</SetPiece.Copy>
        </SetPiece.Position>
      </SetPiece>
    </section>
    <div className="border-y border-line bg-surface">
      <Section>
        <RuleHeading>2027 membership fees</RuleHeading>
        <FeeCards/>
        <aside className="mt-9 max-w-3xl border-y-4 border-double border-line py-4">
          <h3 className="display mb-3 text-lg text-accent-ink">Discounts and help</h3>
          <ul className="space-y-2">
            <li><strong>Early bird.</strong> {price(discounts.earlyBird.amount)} off every fee band until {calendarDate(earlyBirdDeadline, { day: 'numeric', month: 'short', year: 'numeric' })}.</li>
            <li><strong>Siblings.</strong> {price(discounts.sibling.amount)} off each extra child.</li>
            <li><strong>{discounts.fairGo.name}.</strong> Help with fees for families who need it. {discounts.fairGo.detail}</li>
          </ul>
        </aside>
      </Section>
    </div>
    <Section id="join-dates" className="grid items-start gap-8 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
      <div>
        <RuleHeading>Key dates</RuleHeading>
        <SeasonTape/>
      </div>
      <div>
        <PinnedNote>
          <Heading>Every member signs up to</Heading>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>Our code of conduct</li>
            <li>Our sun-safe policy</li>
            <li>Coaches holding a current Blue Card (working with children check)</li>
          </ul>
        </PinnedNote>
        <div className="mt-8">
          <RuleHeading>Volunteers</RuleHeading>
          <div className="mx-auto max-w-sm"><CanteenArt/></div>
          <p className="mt-2 font-bold">Every team needs a manager, and every Saturday needs a canteen roster.</p>
          <div className="mt-2"><ProgrammeLink href="/contact/">Ask about volunteering</ProgrammeLink></div>
        </div>
      </div>
    </Section>
    <ScarfBand/>
    <ClosingCall>
      <Heading>Ready to join the club?</Heading>
      <Standfirst><span className="text-[#fff4dd]">Tell the registrar which team or division you’re interested in.</span></Standfirst>
      <ClosingLink href="/contact/">Send a registration enquiry</ClosingLink>
    </ClosingCall>
  </>;
}
