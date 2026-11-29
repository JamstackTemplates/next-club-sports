import { PageHead } from '../../components/page-head';
import { business } from '../../content/business';
import { KitShirt } from '../../components/programme-art';
import { KitBag } from '../../components/team-equipment';
import { TeamRail } from '../../components/team-rail';
import { Scarf } from '../../components/club-art';
import { ClosingCall, ClosingLink, Heading, RuleHeading, Section } from '../../components/programme';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/teams/', 'Teams & divisions', `Find a ${business.wordmark} football or netball team, check training times and see where spots are open.`);

export default function TeamsPage() {
  return <>
    <PageHead number="01" art={<KitShirt className="mx-auto max-h-32 w-full"/>}>
      <PageHead.Title>Teams &amp; divisions</PageHead.Title>
      <PageHead.Introduction>From a first kick in Junior Football to a Saturday morning walk on the pitch. Find your team.</PageHead.Introduction>
    </PageHead>
    <TeamRail/>
    <Section>
      <RuleHeading>What to bring</RuleHeading>
      <KitBag>
        <KitBag.Item icon="boot">Boots</KitBag.Item>
        <KitBag.Item icon="shin">Shin pads</KitBag.Item>
        <KitBag.Item icon="bottle">Water bottle</KitBag.Item>
        <KitBag.Item icon="socks">Club socks</KitBag.Item>
        <KitBag.Item icon="hat">Hat for summer training</KitBag.Item>
      </KitBag>
    </Section>
    <ClosingCall art={<Scarf variant="hang" className="w-full"/>}>
      <Heading>Found your team?</Heading>
      <ClosingLink href="/join/">Register for 2027</ClosingLink>
    </ClosingCall>
  </>;
}
