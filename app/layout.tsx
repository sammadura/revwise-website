import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MetaPixel from '@/components/MetaPixel';
import { Analytics } from '@vercel/analytics/next';
import { EMAIL, PHONE_TEL, PRICE_MONTHLY } from '@/lib/offer';

// Both faces are fetched once at build time and served from this site.
const fontUi = Geist({
  subsets: ['latin'],
  variable: '--font-ui',
  display: 'swap',
});

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const TITLE = 'RevWise - More Google reviews for your flower shop';
const DESCRIPTION =
  'After every delivery, your customer gets a polite text and email from your shop asking for a Google review. Sympathy orders are skipped. $99 a month, month-to-month, set up with you on a 10-minute call.';

export const metadata: Metadata = {
  metadataBase: new URL('https://getrevwise.com'),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: 'Sam Madura' }],
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    url: 'https://getrevwise.com',
    siteName: 'RevWise',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Google review requests for flower shops',
  description: DESCRIPTION,
  url: 'https://getrevwise.com',
  areaServed: 'US',
  audience: { '@type': 'BusinessAudience', audienceType: 'Independent flower shops' },
  provider: {
    '@type': 'Organization',
    name: 'RevWise',
    legalName: 'REVWISE LLC',
    url: 'https://getrevwise.com',
    email: EMAIL,
    telephone: PHONE_TEL,
    founder: { '@type': 'Person', name: 'Sam Madura' },
    address: { '@type': 'PostalAddress', addressLocality: 'New York', addressRegion: 'NY', addressCountry: 'US' },
  },
  offers: {
    '@type': 'Offer',
    price: String(PRICE_MONTHLY),
    priceCurrency: 'USD',
    url: 'https://getrevwise.com/#pricing',
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      price: String(PRICE_MONTHLY),
      priceCurrency: 'USD',
      unitText: 'month',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fontUi.variable} ${fontMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-71HEG90NPH"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-71HEG90NPH');
          `}
        </Script>

        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MetaPixel />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
