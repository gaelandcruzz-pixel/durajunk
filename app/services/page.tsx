import type { Metadata } from 'next'
import Link from 'next/link'
import QuoteSection from '../components/QuoteSection'
import { SmsLink } from '../components/PhoneLink'

export const metadata: Metadata = {
  title: 'Junk Removal Services | Furniture, Appliances, Cleanouts | Brampton & GTA',
  description:
    'Full-service junk removal in Brampton and the GTA. We remove furniture, appliances, carpet, renovation debris, and more. Same-day pickup available. Call 905-782-6332.',
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-20 text-gray-900">
      <div className="max-w-7xl mx-auto">
        <p className="text-yellow-600 font-bold mb-4">OUR SERVICES</p>
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Junk Removal Services in Brampton & the GTA
        </h1>
        <p className="text-lg text-gray-600 mb-6 max-w-3xl">
          We handle the lifting, loading, hauling, and disposal for homes,
          condos, apartments, garages, storage units, estates, and businesses.
        </p>
        <p className="text-gray-700 mb-8 max-w-3xl">
          <Link href="/pricing" className="font-bold underline underline-offset-4">How quotes work</Link>
          {' · Call or text for a quote.'}
        </p>
        <SmsLink className="inline-flex mb-12 bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold hover:bg-yellow-300">
          Text photos for a quote
        </SmsLink>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { title: 'Furniture Removal', href: '/services/furniture-removal' },
            { title: 'Appliance Removal', href: '/services/appliance-removal' },
            { title: 'Mattress Removal', href: '/services/mattress-removal' },
            { title: 'Hot Tub Removal', href: '/services/hot-tub-removal' },
            { title: 'Garage & Basement Cleanouts', href: '/services/garage-basement-cleanout' },
            { title: 'Estate & Hoarder Cleanouts', href: '/services/estate-hoarder-cleanouts' },
            { title: 'Renovation Debris', href: '/services/construction-debris-removal' },
            { title: 'Demolition', href: '/services/demolition' },
            { title: 'Dump Trailer Rental', href: '/services/dump-trailer-rental', blurb: 'We drop it off and pick it up. You don\'t tow it. Call or text for a quote.' },
            { title: 'Carpet Removal', href: '/contact' },
            { title: 'Office Junk Removal', href: '/contact' },
          ].map((service) => (
            <div key={service.title} className="border rounded-xl p-6 shadow-sm">
              <h2 className="text-xl font-bold mb-3">
                <Link href={service.href} className="hover:text-yellow-700">{service.title}</Link>
              </h2>
              <p className="text-gray-600 mb-4">
                {'blurb' in service
                  ? service.blurb
                  : 'Fast pickup and responsible disposal. Send photos for a quick quote.'}
              </p>
              <a href="tel:9057826332" className="font-bold text-black">
                Call 905-782-6332
              </a>
            </div>
          ))}
        </div>
      </div>
      <QuoteSection heading="Get a Free Quote for Any of These Jobs" />
    </main>
  );
}