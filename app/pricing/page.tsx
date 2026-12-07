import type { Metadata } from 'next'
import { Phone } from 'lucide-react'
import QuoteSection from '../components/QuoteSection'
import { SmsLink } from '../components/PhoneLink'
import { PHONE_DISPLAY, TEL_HREF } from '../lib/site'
import { MINIMUM_LOAD_LABEL } from '../lib/pricing'

export const metadata: Metadata = {
  title: { absolute: 'Junk Removal Pricing in Brampton & the GTA | DuraJunk' },
  description:
    'Minimum load from $100. The final price is confirmed on-site. Call or text 905-782-6332 and send photos for a fast quote.',
  alternates: { canonical: '/pricing' },
}

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Pricing</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{MINIMUM_LOAD_LABEL}</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            The final price is confirmed on-site, before any loading starts.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href={TEL_HREF} className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black px-6 py-4 rounded-xl font-bold hover:bg-yellow-300">
              <Phone className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </a>
            <SmsLink className="inline-flex items-center justify-center gap-2 bg-[#f76a00] text-black px-6 py-4 rounded-xl font-bold hover:bg-[#ff8c3a]">
              Text photos for a fast quote
            </SmsLink>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">Call or text for pricing</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            We don&apos;t publish a fill-level rate card. {MINIMUM_LOAD_LABEL}. Everything above that is quoted from photos, then confirmed on-site.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mb-10">
            <a href={TEL_HREF} className="inline-flex items-center justify-center gap-2 bg-black text-white px-6 py-4 rounded-xl font-bold">
              <Phone className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </a>
            <SmsLink className="inline-flex items-center justify-center gap-2 bg-[#f76a00] text-black px-6 py-4 rounded-xl font-bold hover:bg-[#ff8c3a]">
              Text photos for a fast quote
            </SmsLink>
          </div>

          <h2 className="text-3xl font-bold mb-3">What affects the price</h2>
          <ul className="space-y-3 text-gray-700">
            <li><strong>Volume.</strong> How much of the truck the load fills. A small pickup starts at the minimum.</li>
            <li><strong>Heavy materials.</strong> Tile, drywall and other dense debris take more effort than light household junk. Call or text so we can price that with the load.</li>
            <li><strong>Access.</strong> Stairs, elevators, narrow halls and a long carry from the truck change the job. Photos of the route help.</li>
          </ul>
          <p className="text-gray-600 leading-relaxed mt-6">
            Same-day and next-day visits are available when the schedule allows. The number we give you is the price before anyone lifts a piece.
          </p>
        </div>
      </section>

      <QuoteSection
        heading="Get a price for your load"
        subheading="Text photos for a fast quote. The final price is confirmed on-site before we start."
      />
    </main>
  )
}
