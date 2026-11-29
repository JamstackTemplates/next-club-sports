import { SponsorStand, SponsorshipPackages } from '../../components/hoardings';
import { PageHead } from '../../components/page-head';
import { MiniHoarding } from '../../components/programme-art';
import { ClosingCall, ClosingLink, Heading, RuleHeading, Section } from '../../components/programme';
import { business } from '../../content/business';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/sponsors/', 'Sponsors', `Meet the local businesses behind ${business.wordmark} and see how to sponsor the club.`);

export default function SponsorsPage() {
  return <>
    <PageHead number="04" art={<MiniHoarding/>}>
      <PageHead.Title>The people who keep the lights on</PageHead.Title>
      <PageHead.Introduction>Local sponsors helped pay for our floodlights. Their support also keeps the pitches marked and the canteen stocked.</PageHead.Introduction>
    </PageHead>
    <div className="turf-wash border-y border-line">
      <Section><SponsorStand/></Section>
    </div>
    <Section>
      <RuleHeading>Sponsorship packages</RuleHeading>
      <SponsorshipPackages/>
    </Section>
    <ClosingCall>
      <Heading>Put your business on the touchline</Heading>
      <ClosingLink href="/contact/">Ask about sponsoring the club</ClosingLink>
    </ClosingCall>
  </>;
}
