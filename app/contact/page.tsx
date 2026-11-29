import { business } from '../../content/business';
import { hasClubhouseHours } from '../../content/season';
import { CopyEmail } from '../../components/copy-email';
import { ArtIcon } from '../../components/club-art';
import { ClubhouseHours, GroundAddress, PublicContacts } from '../../components/clubhouse';
import { JamstacksSupportForm } from '../../components/jamstacks-support-form';
import { PageHead } from '../../components/page-head';
import { DeskHeading, DeskNotice, RegistrationDesk, RegistrationHatch } from '../../components/registration-desk';
import { pageMetadata } from '../../lib/metadata';
import { site } from '../../lib/site';

export const metadata = pageMetadata('/contact/', 'Contact', `Ask ${business.wordmark} about registration, come-and-try days, volunteering or sponsoring the club.`);

export default function ContactPage() {
  const hosted = Boolean(site.jamstacksSite && site.jamstacksEmbedUrl);
  return <>
    <PageHead number="05" art={<ArtIcon name="whistle" className="art mx-auto h-14 w-full -rotate-12 text-accent-ink sm:h-24"/>}>
      <PageHead.Title>Contact the club</PageHead.Title>
      <PageHead.Introduction>Ask about a team, a come-and-try day, volunteering or sponsorship. Registrations, team places and sponsorships are only confirmed when the registrar or committee replies, with the registration link and payment details where needed.</PageHead.Introduction>
    </PageHead>
    <RegistrationDesk>
      <RegistrationHatch>
        <DeskHeading>Clubhouse registration desk</DeskHeading>
        {hosted
          ? <JamstacksSupportForm siteId={site.jamstacksSite} embedUrl={site.jamstacksEmbedUrl} email={business.email}/>
          : <div className="border-y border-line py-4">
            <h3 className="font-extrabold">Send an email enquiry</h3>
            <p className="mt-2">Write to the registrar at <a className="text-link wrap-anywhere" href={`mailto:${business.email}`}>{business.email}</a>.</p>
          </div>}
      </RegistrationHatch>
      <DeskNotice>
        <h2 className="display mb-3 text-xl">Useful to include</h2>
        <ul className="mb-5 list-disc space-y-1.5 pl-5 text-sm text-muted">
          <li>The player’s name and age or year of birth if they’re under 18</li>
          <li>Football or netball, and the team or division you’re interested in</li>
          <li>Any previous club</li>
          <li>For sponsorship, your business name and the package you’re interested in</li>
        </ul>
        <div className="grid gap-4 border-t border-line pt-4">
          <div><PublicContacts/>{business.phone && hasClubhouseHours && <p className="mt-1 text-sm text-muted">Call the registrar during clubhouse hours.</p>}<div className="mt-2 print-hide"><CopyEmail email={business.email}/></div></div>
          <GroundAddress/>
          <ClubhouseHours live/>
        </div>
      </DeskNotice>
    </RegistrationDesk>
  </>;
}
