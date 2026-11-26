import type { Metadata } from 'next';
import { business } from '../content/business';
import { absoluteUrl, asset } from './paths';
import { site } from './site';

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = absoluteUrl(path);
  const image = site.url ? `${site.url}/og.png` : asset('/og.png');
  return {
    title, description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website', siteName: business.name, title, description, url, locale: 'en_AU',
      images: [{ url: image, width: 1200, height: 630, alt: 'Riverside Rovers club crest and scarf' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
