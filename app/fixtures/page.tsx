import { FixturesProgramme } from '../../components/fixture-programme';
import { GroundDirections } from '../../components/clubhouse';
import { PageHead } from '../../components/page-head';
import { MiniScoreboard } from '../../components/programme-art';
import { PinnedNote, RuleHeading, Section } from '../../components/programme';
import { season } from '../../content/season';
import { pageMetadata } from '../../lib/metadata';
import { fixturesStructuredData, jsonLd } from '../../lib/structured-data';

export const metadata = pageMetadata('/fixtures/', 'Fixtures', 'Pre-season and rounds 1–3 for Riverside Rovers. Check kick-off times, grounds and match updates for Season 2027.');

export default function FixturesPage() {
  return <>
    <PageHead number="02" art={<MiniScoreboard/>}>
      <PageHead.Title>Fixtures · {season.name}</PageHead.Title>
      <PageHead.Introduction>Pre-season and Rounds 1–3. All kick-off times are local to Brisbane.</PageHead.Introduction>
    </PageHead>
    <div className="wrap pb-10">
      <FixturesProgramme nextLabel="Next up"/>
      <div className="print-hide mt-8 max-w-3xl">
        <PinnedNote>
          <h2 className="display mb-2 text-lg">Matchday notes</h2>
          <p>Mini Rovers play Saturday-morning festivals at Orleigh Park, with no scores or ladders. Senior home matches are by gold-coin donation. Juniors get in free. Postponements are posted here first.</p>
        </PinnedNote>
      </div>
    </div>
    <div className="print-hide turf-wash border-t border-line">
      <Section>
        <RuleHeading>Getting to Orleigh Park</RuleHeading>
        <GroundDirections>Football uses Pitches 1–3. Netball plays at the Riverside Courts at the northern end. Find the clubhouse by Pitch 1 and the car park off Hill End Terrace.</GroundDirections>
      </Section>
    </div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(fixturesStructuredData(new Date())) }}/>
  </>;
}
