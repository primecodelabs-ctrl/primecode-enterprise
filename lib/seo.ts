import type { Metadata } from 'next';

export const siteUrl = 'https://primecodelabs.com';
export const brandName = 'Prime Code';
export const gaMeasurementId = 'G-51RZJ21GRC';

export function pageMetadata({
  title,
  description,
  path = '/',
  keywords = [],
}: {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
}): Metadata {
  const url = `${siteUrl}${path}`;
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: ['Prime Code', 'premium supplements', 'wellness supplements', ...keywords],
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url,
      siteName: brandName,
      title,
      description,
      images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Prime Code premium wellness supplements' }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-image.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
  };
}

export const products = [
  { name: 'NAD+ Cellular Energy', category: 'Liquid Drops', description: 'Daily cellular energy and longevity support in a premium liquid format.' },
  { name: 'Magnesium Complex 6-in-1', category: 'Capsules', description: 'Advanced magnesium support for calm, sleep, and daily balance.' },
  { name: 'Focus & Clarity', category: 'Capsules', description: 'Nootropic support for sharp focus and calm clarity.' },
  { name: 'Women’s Wellness', category: 'Capsules', description: 'Botanical and micronutrient support for women’s daily wellness.' },
  { name: 'Vision Support 8-in-1', category: 'Capsules', description: 'Nutrients and botanicals for daily eye wellness.' },
  { name: 'Essential Gummies', category: 'Gummies', description: 'Simple daily wellness support in a clean gummy format.' },
];
