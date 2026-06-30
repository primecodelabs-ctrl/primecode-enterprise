import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { brandName, gaMeasurementId, pageMetadata, siteUrl } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Prime Code Labs | Premium Wellness Supplements',
  description: 'Prime Code Labs creates premium wellness supplements designed with purpose, backed by science, and manufactured with quality-focused standards.',
  path: '/',
});

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#faf6ed' };

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: brandName,
  url: siteUrl,
  logo: `${siteUrl}/og-image.jpg`,
  sameAs: [siteUrl],
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', url: `${siteUrl}/contact` }],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: brandName,
  url: siteUrl,
  potentialAction: { '@type': 'SearchAction', target: `${siteUrl}/products?search={search_term_string}`, 'query-input': 'required name=search_term_string' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Script async src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`} strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${gaMeasurementId}');
        `}</Script>
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
