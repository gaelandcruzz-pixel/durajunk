import type { Metadata } from 'next'
import { PhoneLink, SmsLink } from '../components/PhoneLink'

export const metadata: Metadata = {
  title: 'Junk Removal Service Areas | Brampton, Mississauga, Toronto & GTA',
  description:
    'DuraJunk serves Brampton, Mississauga, Toronto, Vaughan, Oakville, Milton, Etobicoke, and North York. Call 905-782-6332 for same-day junk removal.',
}

export default function BramptonPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-20">
      <div className="max-w-5xl mx-auto">
        <p className="text-yellow-600 font-bold mb-4">
          SERVICE AREAS
        </p>

        <h1 className="text-5xl font-bold mb-6">
          Junk Removal Service Areas in the GTA
        </h1>

        <p className="text-lg text-gray-600 mb-8">
          DuraJunk picks up in Brampton, Mississauga, Toronto, Vaughan,
          Oakville, Milton, Etobicoke, and North York.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
          {[
            ['Brampton', '/service-areas/brampton'],
            ['Mississauga', '/service-areas/mississauga'],
            ['Toronto', '/service-areas/toronto'],
            ['Vaughan', '/service-areas/vaughan'],
            ['Oakville', '/service-areas/oakville'],
            ['Milton', '/service-areas/milton'],
            ['Etobicoke', '/service-areas/etobicoke'],
            ['North York', '/service-areas/north-york'],
          ].map(([city, href]) => (
            <a key={city} href={href} className="border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm hover:border-yellow-400">
              {city}
            </a>
          ))}
        </div>

        <div className="bg-gray-100 rounded-xl p-8 mb-10">
          <h2 className="text-2xl font-bold mb-4">
            Same Day Service Available
          </h2>

          <p>
            Need junk removed today? Call <PhoneLink className="font-bold underline">905-782-6332</PhoneLink> or <SmsLink className="font-bold underline">text photos for a quote</SmsLink>.
          </p>

          <a
            href="tel:9057826332"
            className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-lg font-bold"
          >
            Call Now
          </a>
        </div>

        <h2 className="text-3xl font-bold mb-4">
          Junk Removal Services
        </h2>

        <ul className="space-y-2 text-lg">
          <li>✓ Furniture Removal</li>
          <li>✓ Appliance Removal</li>
          <li>✓ Garage Cleanouts</li>
          <li>✓ Basement Cleanouts</li>
          <li>✓ Carpet Removal</li>
          <li>✓ Storage Unit Cleanouts</li>
          <li>✓ Estate Cleanouts</li>
          <li>✓ Construction Debris Removal</li>
        </ul>
      </div>
    </main>
  );
}