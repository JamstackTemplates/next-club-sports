import type { Metadata } from 'next';
import { business } from '../content/business';
import { ArtIcon, Crest } from '../components/club-art';
import { LostBall } from '../components/programme-art';
import { SiteLink } from '../components/site-link';

export const metadata: Metadata = {
  title: 'Over the fence and into the river',
  description: `Find your way back to ${business.wordmark} teams and fixtures.`,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <section className="wrap pt-8 pb-12 text-center sm:pt-10">
    <div className="mx-auto mb-3 flex w-fit items-center gap-3 text-accent-ink"><Crest small className="h-11 w-10"/><span className="numerals text-4xl">404</span></div>
    <h1 className="double-rule display mx-auto mb-5 max-w-4xl py-4 text-[clamp(1.85rem,5vw,4.7rem)] text-accent-ink">Over the fence and into the river</h1>
    <LostBall/>
    <div className="mx-auto mt-4 flex max-w-4xl flex-wrap justify-center gap-3 border-t border-line pt-4">
      <SiteLink href="/" className="button button-quiet gap-2"><ArtIcon name="home" className="size-5"/>Home</SiteLink>
      <SiteLink href="/teams/" className="button button-quiet gap-2"><ArtIcon name="home" className="size-5"/>Teams</SiteLink>
      <SiteLink href="/fixtures/" className="button button-quiet gap-2"><ArtIcon name="away" className="size-5"/>Fixtures</SiteLink>
    </div>
  </section>;
}
