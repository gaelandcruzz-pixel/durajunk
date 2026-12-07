import type { Metadata } from "next";
import Script from "next/script";
import Header from "./components/Header";
import FloatingCTA from "./components/FloatingCTA";
import ClickTracker from "./components/ClickTracker";
import { EmailLink, PhoneLink, SmsLink } from "./components/PhoneLink";
import { CONTACT_EMAIL, HOURS_LABEL, PHONE_DISPLAY, SITE_URL } from "./lib/site";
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
  name: 'DuraJunk',
  telephone: '+1-905-782-6332',
  email: CONTACT_EMAIL,
  url: BASE,
  description:
    'Same-day junk removal in Brampton, Mississauga, Toronto and the GTA. We remove furniture, appliances, garage junk, estate cleanouts and more.',
  priceRange: '$$',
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
    { '@type': 'City', name: 'Brampton' },
    { '@type': 'City', name: 'Mississauga' },
    { '@type': 'City', name: 'Toronto' },
    { '@type': 'City', name: 'Vaughan' },
    { '@type': 'City', name: 'Oakville' },
    { '@type': 'City', name: 'Milton' },
    { '@type': 'City', name: 'Etobicoke' },
    { '@type': 'City', name: 'North York' },
  ],
  serviceType: [
    'Junk Removal',
    'Furniture Removal',
    'Appliance Removal',
    'Garage Cleanout',
    'Basement Cleanout',
    'Estate Cleanout',
    'Renovation Debris Removal',
    'Carpet Removal',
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
  const metaPixelId = publicId(process.env.NEXT_PUBLIC_META_PIXEL_ID);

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
        {metaPixelId && (
          <Script id="meta-pixel" strategy="afterInteractive">{`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${metaPixelId}');
            fbq('track', 'PageView');
          `}</Script>
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />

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
                <li><a href="/services" className="hover:text-white">Furniture Removal</a></li>
                <li><a href="/services" className="hover:text-white">Appliance Removal</a></li>
                <li><a href="/services" className="hover:text-white">Garage Cleanouts</a></li>
                <li><a href="/services" className="hover:text-white">Estate Cleanouts</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-3">Service Areas</h3>
              <ul className="space-y-1 text-gray-300 text-sm">
                <li><a href="/service-areas/brampton" className="hover:text-white">Brampton</a></li>
                <li><a href="/service-areas/mississauga" className="hover:text-white">Mississauga</a></li>
                <li><a href="/service-areas/toronto" className="hover:text-white">Toronto</a></li>
                <li><a href="/service-areas/vaughan" className="hover:text-white">Vaughan</a></li>
                <li><a href="/service-areas/oakville" className="hover:text-white">Oakville</a></li>
                <li><a href="/service-areas/milton" className="hover:text-white">Milton</a></li>
                <li><a href="/service-areas/etobicoke" className="hover:text-white">Etobicoke</a></li>
                <li><a href="/service-areas/north-york" className="hover:text-white">North York</a></li>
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
              <p className="text-gray-300 text-sm mt-1">{HOURS_LABEL}</p>
              <a
                href="https://www.youtube.com/@gaelandcruz"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-gray-300 text-sm mt-3 hover:text-white underline underline-offset-4"
              >
                Watch our jobs on YouTube
              </a>
            </div>
          </div>

          <p className="text-center text-gray-500 text-sm mt-10">
            © 2026 DuraJunk. Serving Brampton, Mississauga, Toronto & the GTA.
          </p>
        </footer>
      </body>
    </html>
  );
}
