import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import { Nav } from '@/components/layout/Nav'
import { Footer } from '@/components/layout/Footer'
import { HideOnLanding } from '@/components/layout/HideOnLanding'
import { ConversionTracker } from '@/components/analytics/ConversionTracker'
import { Analytics } from '@/components/analytics/Analytics'
import { MetaPixel } from '@/components/analytics/MetaPixel'
import { ConsentBanner } from '@/components/analytics/ConsentBanner'

// Fonts are bundled in app/fonts (SIL Open Font License, see OFL-*.txt) rather
// than fetched from Google Fonts at build time: that fetch failed on Vercel
// more than once and silently kept the old site live. Variable fonts cover
// every weight the old Google config loaded (Playfair 400-700, DM Sans
// 300-700); Nunito is only used at 900 for the wordmark.
const playfair = localFont({
  src: './fonts/playfair-display-latin-wght-normal.woff2',
  variable: '--font-display',
  display: 'swap',
  weight: '400 900',
  style: 'normal',
})

const dmSans = localFont({
  src: './fonts/dm-sans-latin-wght-normal.woff2',
  variable: '--font-body',
  display: 'swap',
  weight: '100 1000',
  style: 'normal',
})

const nunito = localFont({
  src: './fonts/nunito-latin-900-normal.woff2',
  variable: '--font-logo',
  display: 'swap',
  weight: '900',
  style: 'normal',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://www.ceypall.com'),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.png', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.png',
  },
  title: {
    default: 'CeyPall (Pvt) Ltd — ISPM 15 Certified Wooden Pallets, Sri Lanka',
    template: '%s | CeyPall',
  },
  description:
    'CeyPall manufactures heat-treated, IPPC-stamped wooden pallets for export and storage. ISPM 15 certified. Custom sizes. Island-wide delivery across Sri Lanka.',
  authors: [{ name: 'CeyPall (Pvt) Ltd', url: 'https://www.ceypall.com' }],
  creator: 'CeyPall (Pvt) Ltd',
  publisher: 'CeyPall (Pvt) Ltd',
  verification: {
    other: {
      'msvalidate.01': '8007F79D9D0F89E8137D0D777B9BD4C3',
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.ceypall.com',
  },
  openGraph: {
    siteName: 'CeyPall (Pvt) Ltd',
    locale: 'en_LK',
    type: 'website',
    url: 'https://www.ceypall.com',
    title: 'CeyPall (Pvt) Ltd — ISPM 15 Certified Wooden Pallets, Sri Lanka',
    description:
      'CeyPall manufactures heat-treated, IPPC-stamped wooden pallets for export and storage. ISPM 15 certified. Custom sizes. Island-wide delivery across Sri Lanka.',
    images: [
      {
        url: '/opengimage.jpg',
        width: 1200,
        height: 630,
        alt: 'CeyPall — ISPM 15 certified wooden pallets, Sri Lanka',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CeyPall (Pvt) Ltd — ISPM 15 Certified Wooden Pallets, Sri Lanka',
    description:
      'Heat-treated, IPPC-stamped wooden pallets for Sri Lankan exporters. Custom sizes, island-wide delivery, ISPM 15 compliant.',
    images: ['/opengimage.jpg'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://www.ceypall.com/#organization',
        name: 'CeyPall (Pvt) Ltd',
        url: 'https://www.ceypall.com',
        logo: 'https://www.ceypall.com/logo.png',
        image: 'https://www.ceypall.com/hero.jpg',
        description:
          "Sri Lanka's dedicated ISPM 15-certified wooden pallet manufacturer. IPPC-stamped heat treated pallets for export, supplying island-wide.",
        telephone: '+94714711417',
        email: 'office@ceypall.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1088 Colombo Road, Daluwakotuwa',
          addressLocality: 'Kochchikade',
          addressRegion: 'Western Province',
          postalCode: '11540',
          addressCountry: 'LK',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 7.2533,
          longitude: 79.8544,
        },
        foundingDate: '2025-10-03',
        areaServed: { '@type': 'Country', name: 'Sri Lanka' },
        sameAs: [
          'https://www.facebook.com/profile.php?id=61587265021762',
          'https://www.instagram.com/ceypall/',
          'https://www.linkedin.com/company/ceypall-pvt-ltd/',

          'https://maps.google.com/?cid=2049753436091962079',
        ],
      },
      {
        '@type': 'LocalBusiness',
        '@id': 'https://www.ceypall.com/#local-business',
        name: 'CeyPall (Pvt) Ltd',
        description:
          "Sri Lanka's dedicated export pallet manufacturer. ISPM 15 certified, IPPC-stamped heat treated wooden pallets for exporters island-wide.",
        url: 'https://www.ceypall.com',
        telephone: '+94714711417',
        email: 'office@ceypall.com',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '1088 Colombo Road, Daluwakotuwa',
          addressLocality: 'Kochchikade',
          addressRegion: 'Western Province',
          postalCode: '11540',
          addressCountry: 'LK',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 7.2533,
          longitude: 79.8544,
        },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '08:30',
          closes: '17:30',
        },
        priceRange: 'LKR',
        currenciesAccepted: 'LKR, USD',
        paymentAccepted: 'Bank Transfer, Cheque, Cash',
        areaServed: [
          { '@type': 'Country', name: 'Sri Lanka' },
          { '@type': 'AdministrativeArea', name: 'Western Province' },
          { '@type': 'City', name: 'Colombo' },
          { '@type': 'City', name: 'Katunayake' },
          { '@type': 'City', name: 'Negombo' },
          { '@type': 'City', name: 'Kochchikade' },
        ],
        hasMap: 'https://maps.google.com/?cid=2049753436091962079',
        foundingDate: '2025-10-03',
        sameAs: [
          'https://www.facebook.com/profile.php?id=61587265021762',
          'https://www.instagram.com/ceypall/',
          'https://www.linkedin.com/company/ceypall-pvt-ltd/',

          'https://maps.google.com/?cid=2049753436091962079',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': 'https://www.ceypall.com/#website',
        name: 'CeyPall (Pvt) Ltd',
        url: 'https://www.ceypall.com',
        description: "Sri Lanka's dedicated ISPM 15-certified wooden pallet manufacturer.",
        publisher: { '@id': 'https://www.ceypall.com/#organization' },
      },
    ],
  }

  return (
    <html lang="en-LK" className={`${playfair.variable} ${dmSans.variable} ${nunito.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/* Google Consent Mode v2 — set defaults synchronously in <head> so
            they land before gtag.js executes. A prior "granted" choice stored
            in localStorage is applied immediately. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});try{if(localStorage.getItem('ceypall_consent')==='granted'){gtag('consent','update',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});}}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Analytics />
        <MetaPixel />
        <ConversionTracker />
        <ConsentBanner />
        <HideOnLanding>
          <Nav />
        </HideOnLanding>
        <main className="flex-1 pt-[72px]">{children}</main>
        <HideOnLanding>
          <Footer />
        </HideOnLanding>

        <a
          href="https://wa.me/94714711417?text=Hi%20CeyPall%2C%20I%20need%20a%20pallet%20quote.%20What%20information%20do%20you%20need%20from%20me%3F"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] hover:bg-[#20BA5A] text-white text-sm font-semibold px-4 py-3 shadow-lg transition-all duration-200 hover:scale-105"
          style={{ borderRadius: '50px' }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 flex-shrink-0">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.112 1.526 5.836L.057 23.215a.75.75 0 00.916.927l5.596-1.451A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.71 9.71 0 01-4.953-1.355l-.355-.211-3.655.948.977-3.533-.232-.366A9.712 9.712 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
          </svg>
          Chat with us
        </a>
      </body>
    </html>
  )
}
