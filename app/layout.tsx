import type { Metadata } from "next";
import Script from "next/script";
import Header from "./components/Header";
import HolidayBanner from "./components/HolidayBanner";
import FloatingCTA from "./components/FloatingCTA";
import ClickTracker from "./components/ClickTracker";
import MetaPixel from "./components/MetaPixel";
import { EmailLink, PhoneLink, SmsLink } from "./components/PhoneLink";
import { CONTACT_EMAIL, HOURS_LABEL, PAYMENT_METHODS, PHONE_DISPLAY, PHONE_E164, SITE_URL } from "./lib/site";
import "./globals.css";

const BASE = SITE_URL

function publicId(value: string | undefined) {
  if (!value || !/^[A-Za-z0-9_-]{4,40}$/.test(value)) return ''
  return value
}

export const metadata: Metadata = {
  metadataBase: new URL(BASE),
  title: {
    default: 'Junk Removal Brampton & GTA | Same-Day Service | DuraJunk',
    template: '%s | DuraJunk',
  },
  description:
    'Same-day junk removal in Brampton, Mississauga, Toronto & the GTA. Furniture, appliances, garage cleanouts, estate cleanouts and more. Call 905-782-6332 for a free quote.',
  alternates: {
    // Relative "./" resolves against each page's path and metadataBase (apex).
    canonical: './',
  },
  openGraph: {
    type: 'website',
    siteName: 'DuraJunk',
    // Relative "./" resolves against each page path, same as alternates.canonical.
    url: './',
    images: [{ url: '/images/jobs/IMG_6993.jpeg', width: 1600, height: 1200, alt: 'DuraJunk — Brampton & GTA' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/jobs/IMG_6993.jpeg'],
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://durajunk.ca/#business',
  name: 'DuraJunk',
  telephone: PHONE_E164,
  email: CONTACT_EMAIL,
  url: BASE,
  description:
    'Same-day junk removal in Brampton, Mississauga, Toronto and the GTA. We remove furniture, appliances, garage junk, estate cleanouts and more.',
  paymentAccepted: PAYMENT_METHODS,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],
      opens: '08:00',
      closes: '22:00',
    },
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Brampton',
    addressRegion: 'ON',
    addressCountry: 'CA',
  },
  areaServed: [
    'Toronto', 'Scarborough', 'North York', 'Etobicoke', 'Mississauga', 'Brampton', 'Bolton',
    'Vaughan', 'Richmond Hill', 'Markham', 'Aurora', 'Newmarket', 'Stouffville', 'Pickering',
    'Ajax', 'Whitby', 'Oakville', 'Burlington', 'Milton', 'Hamilton', 'Barrie', 'Bradford',
  ].map((name) => ({ '@type': 'City', name })),
  serviceType: [
    'Junk Removal',
    'Furniture Removal',
    'Appliance Removal',
    'Garage Cleanout',
    'Basement Cleanout',
    'Estate Cleanout',
    'Renovation Debris Removal',
    'Demolition',
    'Carpet Removal',
    'Dump trailer rental',
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const phone = PHONE_DISPLAY;
  const gaId = publicId(process.env.NEXT_PUBLIC_GA_ID);
  const googleAdsId = publicId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID);

  return (
    <html lang="en">
      <body className="pb-20 md:pb-0">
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
        <Header phone={phone} />

        {children}

        <FloatingCTA />

        <footer className="bg-black text-white px-6 py-10">
          <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-xl mb-3">DuraJunk</h3>
              <p className="text-gray-300 text-sm">
                Fast, affordable junk removal for homes, apartments, garages,
                storage units, estates, and businesses across Brampton and the GTA.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-3">Services</h3>
              <ul className="space-y-1 text-gray-300 text-sm">
                <li><a href="/services" className="hover:text-white">All Services</a></li>
                <li><a href="/services/furniture-removal" className="hover:text-white">Furniture Removal</a></li>
                <li><a href="/services/appliance-removal" className="hover:text-white">Appliance Removal</a></li>
                <li><a href="/services/mattress-removal" className="hover:text-white">Mattress Removal</a></li>
                <li><a href="/services/garage-basement-cleanout" className="hover:text-white">Garage &amp; Basement</a></li>
                <li><a href="/services/estate-hoarder-cleanouts" className="hover:text-white">Estate &amp; Hoarder Cleanouts</a></li>
                <li><a href="/services/hot-tub-removal" className="hover:text-white">Hot Tub Removal</a></li>
                <li><a href="/services/construction-debris-removal" className="hover:text-white">Renovation Debris</a></li>
                <li><a href="/services/demolition" className="hover:text-white">Demolition</a></li>
                <li><a href="/services/dump-trailer-rental" className="hover:text-white">Dump Trailer Rental</a></li>
                <li><a href="/pricing" className="hover:text-white">How quotes work</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-3">Service Areas</h3>
              <ul className="space-y-1 text-gray-300 text-sm">
                {[
                  ['Toronto', '/service-areas/toronto'],
                  ['Scarborough', '/service-areas/scarborough'],
                  ['North York', '/service-areas/north-york'],
                  ['Etobicoke', '/service-areas/etobicoke'],
                  ['Mississauga', '/service-areas/mississauga'],
                  ['Brampton', '/service-areas/brampton'],
                  ['Bolton', '/service-areas/bolton'],
                  ['Vaughan', '/service-areas/vaughan'],
                  ['Richmond Hill', '/service-areas/richmond-hill'],
                  ['Markham', '/service-areas/markham'],
                  ['Aurora', '/service-areas/aurora'],
                  ['Newmarket', '/service-areas/newmarket'],
                  ['Stouffville', '/service-areas/stouffville'],
                  ['Pickering', '/service-areas/pickering'],
                  ['Ajax', '/service-areas/ajax'],
                  ['Whitby', '/service-areas/whitby'],
                  ['Oakville', '/service-areas/oakville'],
                  ['Burlington', '/service-areas/burlington'],
                  ['Milton', '/service-areas/milton'],
                  ['Hamilton', '/service-areas/hamilton'],
                  ['Barrie', '/service-areas/barrie'],
                  ['Bradford', '/service-areas/bradford'],
                ].map(([name, href]) => (
                  <li key={href}><a href={href} className="hover:text-white">{name}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-3">Contact</h3>
              <PhoneLink className="text-yellow-400 font-bold text-lg">
                {phone}
              </PhoneLink>
              <p className="text-gray-300 text-sm mt-2">
                <PhoneLink className="underline underline-offset-2">Call</PhoneLink>
                {' or '}
                <SmsLink className="underline underline-offset-2">text</SmsLink>
                {' for a free quote.'}
              </p>
              <p className="text-gray-300 text-sm mt-2">
                <EmailLink className="underline underline-offset-2">info@durajunk.ca</EmailLink>
              </p>
              <p className="text-gray-300 text-sm mt-2">{PAYMENT_METHODS}.</p>
              <p className="text-gray-300 text-sm mt-1">{HOURS_LABEL}</p>
              <a href="/privacy" className="block text-gray-300 text-sm mt-3 hover:text-white underline underline-offset-4 w-fit">
                Privacy
              </a>
              <a
                href="/videos"
                className="block text-gray-300 text-sm mt-3 hover:text-white underline underline-offset-4 w-fit"
              >
                See us in action
              </a>
              <a
                href="https://www.youtube.com/@gaelandcruz"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-300 text-sm mt-3 hover:text-white underline underline-offset-4 w-fit"
              >
                Watch our jobs on YouTube
              </a>
            </div>
          </div>

          <p className="text-center text-gray-400 text-sm mt-10">
            © 2026 DuraJunk. Serving Toronto and the GTA, from Hamilton to Ajax and north to Barrie.
          </p>
        </footer>
      </body>
    </html>
  );
}
