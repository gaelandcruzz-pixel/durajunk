import type { Metadata } from 'next'
import QuoteSection from '../components/QuoteSection'
import CallForPricing from '../components/CallForPricing'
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
          <p className="text-gray-300 text-lg leading-relaxed">
            The final price is confirmed on-site, before any loading starts. Call or text for anything beyond the minimum.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">What affects the price</h2>
          <ul className="space-y-3 text-gray-700">
            <li><strong>Volume.</strong> How much of the truck the load fills. A small pickup starts at the minimum.</li>
            <li><strong>Heavy materials.</strong> Tile, drywall and other dense debris take more effort than light household junk. Call or text so we can price that with the load.</li>
            <li><strong>Access.</strong> Stairs, elevators, narrow halls and a long carry from the truck change the job. Photos of the route help.</li>
          </ul>
          <p className="text-gray-600 leading-relaxed mt-6">
            Same-day and next-day visits are available when the schedule allows. {MINIMUM_LOAD_LABEL}. The number we give you is the price before anyone lifts a piece.
          </p>
          <CallForPricing dark />
        </div>
      </section>

      <QuoteSection
        heading="Get a price for your load"
        subheading="Text photos for a fast quote. The final price is confirmed on-site before we start."
      />
    </main>
  )
}
