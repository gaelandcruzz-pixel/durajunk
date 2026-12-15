import type { Metadata } from "next";
import Link from "next/link";
import localFont from "next/font/local";
import Script from "next/script";
import Header from "./components/Header";
import HolidayBanner from "./components/HolidayBanner";
import FloatingCTA from "./components/FloatingCTA";
import ClickTracker from "./components/ClickTracker";
import MetaPixel from "./components/MetaPixel";
import Breadcrumbs from "./components/Breadcrumbs";
import { EmailLink, PhoneLink } from "./components/PhoneLink";
import {
  AREAS,
  CONTACT_EMAIL,
  FACEBOOK_URL,
  HOURS_LABEL,
  INSTAGRAM_URL,
  PAYMENT_METHODS,
  PHONE_PARENS,
  SERVICES,
  SITE_URL,
} from "./lib/site";
import "./globals.css";

const bricolage = localFont({
  src: "./fonts/bricolage.ttf",
  variable: "--font-bricolage",
  display: "swap",
  weight: "200 800",
});

const dmSans = localFont({
  src: "./fonts/dmsans.ttf",
  variable: "--font-dm",
  display: "swap",
  weight: "100 1000",
});

const BASE = SITE_URL

function publicId(value: string | undefined) {
  if (!value || !/^[A-Za-z0-9_-]{4,40}$/.test(value)) return ''
  return value
}

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: 'Junk Removal Toronto & GTA | Same-Day Service | DuraJunk',
    template: '%s | DuraJunk',
  },
  description:
    'Junk removal Toronto & GTA. Same-day junk removal, cleanouts and demolition within 100 km of Toronto, 8am–10pm, 7 days. Call or text 905-782-6332 for a quote.',
  alternates: {
    canonical: './',
  },
  openGraph: {
    type: 'website',
    siteName: 'DuraJunk',
    url: './',
    images: [{ url: '/images/jobs/IMG_6993.jpeg', width: 1600, height: 1200, alt: 'DuraJunk junk removal in Toronto and the GTA' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/jobs/IMG_6993.jpeg'],
  },
};

const CITIES = [
  'Toronto', 'Brampton', 'Mississauga', 'Vaughan', 'Markham', 'Oakville',
  'Scarborough', 'North York', 'Etobicoke', 'Richmond Hill', 'Aurora',
  'Newmarket', 'Stouffville', 'Pickering', 'Ajax', 'Whitby', 'Burlington',
  'Milton', 'Hamilton', 'Barrie', 'Bradford', 'Bolton',
]

const SERVICE_NAMES = [
  'Junk removal',
  'Garage and basement cleanouts',
  'Estate and hoarder cleanouts',
  'Furniture removal',
  'Appliance removal',
  'Mattress removal',
  'Hot tub removal',
  'Construction debris removal',
  'Yard waste removal',
  'Demolition',
  'Dump trailer rental',
]

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'],
  '@id': 'https://durajunk.ca/#business',
  name: 'DuraJunk',
  url: `${BASE}/`,
  telephone: '+1-905-782-6332',
  email: CONTACT_EMAIL,
  description:
    'Junk removal, cleanouts and demolition in Toronto and the GTA. Same-day service within 100 km of Toronto, 8am to 10pm, 7 days a week. Call or text for a quote.',
  logo: `${BASE}/logos/durajunk-red-transparent.png`,
  image: `${BASE}/logos/durajunk-red-transparent.png`,
  paymentAccepted: PAYMENT_METHODS,
  areaServed: [
    ...CITIES.map((name) => ({ '@type': 'City', name })),
    {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: 43.6532,
        longitude: -79.3832,
      },
      geoRadius: '100000',
    },
  ],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '08:00',
      closes: '22:00',
    },
  ],
  openingHours: 'Mo-Su 08:00-22:00',
  sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'DuraJunk services',
    itemListElement: SERVICE_NAMES.map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
    })),
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gaId = publicId(process.env.NEXT_PUBLIC_GA_ID);
  const googleAdsId = publicId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID);

  return (
    <html lang="en-CA" className={`${bricolage.variable} ${dmSans.variable}`}>
      <body className="pb-24 md:pb-0">
        <ClickTracker />
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');
              ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ''}
            `}</Script>
          </>
        )}
        <MetaPixel />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />

        <HolidayBanner />
        <Header />
        <Breadcrumbs />

        {children}

        <FloatingCTA />

        <footer className="site-footer">
          <div className="wrap">
            <div className="cols">
              <div>
                <img src="/logos/durajunk-red-transparent.png" alt="DuraJunk" width={600} height={209} className="h-14 w-auto mb-3" />
                <p>Junk removal, cleanouts and demolition across Toronto and the GTA. Same-day service within 100 km of Toronto.</p>
                <p className="mt-3 text-sm">
                  Part of the Dura family:{' '}
                  <a href="https://www.durapest.ca" target="_blank" rel="noopener noreferrer">Pest control</a>
                  {' · '}
                  <a href="https://www.durawash.ca" target="_blank" rel="noopener noreferrer">Power washing</a>
                  {' · '}
                  <a href="https://www.durasnow.ca" target="_blank" rel="noopener noreferrer">Snow removal</a>
                </p>
              </div>
              <div>
                <h2>Services</h2>
                <ul>
                  {SERVICES.map((service) => (
                    <li key={service.href}><Link href={service.href}>{service.name}</Link></li>
                  ))}
                  <li><Link href="/videos">See us in action</Link></li>
                  <li><Link href="/jobs">Recent jobs</Link></li>
                  <li><Link href="/blog">Blog</Link></li>
                </ul>
              </div>
              <div>
                <h2>Service areas</h2>
                <ul>
                  {AREAS.map((area) => (
                    <li key={area.href}><Link href={area.href}>{area.name}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Contact</h2>
                <p>
                  <PhoneLink className="font-bold text-lg text-[#17120F]">{PHONE_PARENS}</PhoneLink>
                </p>
                <p className="mt-2">Call or text for a quote.</p>
                <p className="mt-2"><EmailLink /></p>
                <p className="mt-2">{HOURS_LABEL}</p>
                <p className="mt-2">{PAYMENT_METHODS}.</p>
                <p className="mt-3">
                  <a href={INSTAGRAM_URL}>Instagram</a>
                  {' · '}
                  <a href={FACEBOOK_URL}>Facebook</a>
                </p>
                <Link href="/privacy" className="block mt-3">Privacy</Link>
                <a href="https://www.youtube.com/@gaelandcruz" target="_blank" rel="noopener noreferrer" className="block mt-2">
                  Watch our jobs on YouTube
                </a>
              </div>
            </div>
            <p className="legal">© 2026 DuraJunk. Serving Toronto and the GTA, from Hamilton to Ajax and north to Barrie.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
