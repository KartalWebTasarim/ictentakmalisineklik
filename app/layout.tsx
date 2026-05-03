import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'İçten Takma Sineklik - Estetik Çözüm Hemen Sipariş Vermek',
  description:
    'İçten Takma Sineklik sistemleri ile yaşam alanlarınızı ferah hale getirin. Hızlı montaj ve estetik tasarım için hemen sipariş verin.',
  keywords:
    'içten takmalı sineklik, plise sineklik, sineklik sistemleri, alüminyum sineklik, sineklik firmaları, plise perde, sineklik montaj, pencere sinekliği',
  authors: [{ name: 'İçten Takma Sineklik' }],
  creator: 'İçten Takma Sineklik',
  publisher: 'İçten Takma Sineklik',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: {
    canonical: 'https://ictentakmalisineklik.com.tr',
  },
  openGraph: {
    type: 'website',
    url: 'https://ictentakmalisineklik.com.tr',
    title: 'İçten Takma Sineklik - Estetik Çözüm Hemen Sipariş Vermek',
    description:
      'İçten Takma Sineklik sistemleri ile yaşam alanlarınızı ferah hale getirin. Hızlı montaj ve estetik tasarım için hemen sipariş verin.',
    siteName: 'İçten Takma Sineklik',
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ictentakmalisineklik',
    creator: '@ictentakmalisineklik',
    title: 'İçten Takma Sineklik - Estetik Çözüm Hemen Sipariş Vermek',
    description:
      'İçten Takma Sineklik sistemleri ile yaşam alanlarınızı ferah hale getirin. Hızlı montaj ve estetik tasarım için hemen sipariş verin.',
  },
  metadataBase: new URL('https://ictentakmalisineklik.com.tr'),
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Fenetre Systems',
  url: 'https://ictentakmalisineklik.com.tr',
  logo: 'https://ictentakmalisineklik.com.tr/logo.png',
  telephone: '+905403363873',
  email: 'info@fenetresystems.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Cumhuriyet Mah. 2233 Sok. No:4/A',
    addressLocality: 'Gebze',
    addressRegion: 'Kocaeli',
    postalCode: '41400',
    addressCountry: 'TR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '40.8027',
    longitude: '29.4308',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '08:30',
    closes: '18:30',
  },
  sameAs: [
    'https://www.facebook.com/FenetreSystems/',
    'https://www.instagram.com/fenetresystems/',
    'https://x.com/FenetreSystems',
    'https://www.linkedin.com/company/fenetresystems/',
    'https://tr.pinterest.com/fenetresystems/',
    'https://www.youtube.com/@FenetreSystems',
    'https://www.fenetresystems.com',
  ],
  areaServed: ['TR', 'DE', 'FR', 'NL', 'BE', 'AT', 'CH', 'GB', 'SE', 'DK', 'NO'],
  priceRange: '₺₺',
  description:
    'Fenetre Systems, içten takmalı sineklik, plise sineklik, plise perde, jaluzi perde, düet perde, honeycomb perde ve zip perde sistemleri üretimi yapan Gebze Kocaeli merkezli bir firmadır.',
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Ana Sayfa',
      item: 'https://ictentakmalisineklik.com.tr',
    },
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'İçten Takmalı Sineklik – Fenetre Systems',
  url: 'https://ictentakmalisineklik.com.tr',
  potentialAction: {
    '@type': 'SearchAction',
    target: 'https://ictentakmalisineklik.com.tr/?q={search_term_string}',
    'query-input': 'required name=search_term_string',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={inter.variable}>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://ictentakmalisineklik.com.tr" />
        <meta name="theme-color" content="#83bd81" />
        <meta name="geo.region" content="TR-41" />
        <meta name="geo.placename" content="Gebze, Kocaeli, Türkiye" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="pb-mobile md:pb-0">{children}</body>
    </html>
  )
}
