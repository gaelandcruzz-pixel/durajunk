import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import QuoteSection from '../components/QuoteSection'
import { SmsLink } from '../components/PhoneLink'
import { PHONE_DISPLAY, TEL_HREF } from '../lib/site'
import { FILL_LEVEL_PRICES, FILL_LEVELS_LABEL, MINIMUM_LOAD_LABEL, PRICING_RANGE_TODO } from '../lib/pricing'

export const metadata: Metadata = {
  title: 'Junk Removal Pricing in Brampton & the GTA',
  description:
    'Minimum load from $100. Fill levels from $100, with the final price confirmed on-site before we start. Call or text 905-782-6332.',
  alternates: { canonical: '/pricing' },
}

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Pricing</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {MINIMUM_LOAD_LABEL}
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            {FILL_LEVELS_LABEL}. We tell you the number before anyone lifts a piece.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={TEL_HREF}
              className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black px-6 py-4 rounded-xl font-bold hover:bg-yellow-300"
            >
              <Phone className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </a>
            <SmsLink className="inline-flex items-center justify-center gap-2 bg-[#f76a00] text-black px-6 py-4 rounded-xl font-bold hover:bg-[#ff8c3a]">
              Text photos for a quote
            </SmsLink>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">How a load is priced</h2>
          <p className="text-gray-600 leading-relaxed mb-8">
            Price follows how much of the truck the load fills. A small pickup starts
            at the minimum. Larger fills are confirmed from photos or on site, before
            work begins. There is no separate list of approved ranges yet.
          </p>
          <div className="overflow-x-auto border border-gray-200 rounded-2xl">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left p-4 font-bold">Fill level</th>
                  <th className="text-left p-4 font-bold">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                <tr>
                  <td className="p-4 font-medium">Minimum load</td>
                  <td className="p-4 font-bold">From $100</td>
                </tr>
                {FILL_LEVEL_PRICES.map((level) => (
                  <tr key={level.id}>
                    <td className="p-4 font-medium">{level.label}</td>
                    <td className="p-4">
                      {level.range ? (
                        <span className="font-bold">{level.range}</span>
                      ) : (
                        <span className="inline-block text-amber-950 bg-amber-50 border border-amber-300 rounded-lg px-3 py-1.5">
                          {PRICING_RANGE_TODO}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-500 text-sm mt-4">
            The notes in the table are waiting on a pricing benchmark and owner approval.
            They are not prices. A general discussion of how junk removal is priced is in
            the{' '}
            <Link href="/blog/how-much-does-junk-removal-cost-brampton" className="underline">
              pricing guide
            </Link>
            . That article is not this rate card.
          </p>
        </div>
      </section>

      <QuoteSection
        heading="Get a price for your load"
        subheading="Photos are the fastest way to a number. The final price is confirmed on-site before we start."
      />
    </main>
  )
}
