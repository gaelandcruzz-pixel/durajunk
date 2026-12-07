import type { Metadata } from 'next'
import QuoteSection from '../components/QuoteSection'
import CallForPricing from '../components/CallForPricing'
import { FaqList, JsonLd, faqSchema } from '../components/seo'
import { EMERGENCY_FEE, PAYMENT_METHODS, SERVICE_AREA } from '../lib/site'

export const metadata: Metadata = {
  title: { absolute: 'How Junk Removal Quotes Work | DuraJunk' },
  description:
    'How DuraJunk quotes junk removal in Brampton and the GTA. Call or text 905-782-6332. No published prices. Cash, credit, debit and e-transfer.',
  alternates: { canonical: '/pricing' },
}

const faqs = [
  {
    q: 'How do I get a junk removal quote?',
    a: 'Call or text for a quote. Send photos of the load and the way out. The final price is confirmed on-site, before any loading starts.',
  },
  {
    q: 'What affects the price?',
    a: 'Volume, heavy materials, and access. How much of the truck the load fills, how dense the material is, and stairs, elevators or a long carry all change the job. Call or text for a quote.',
  },
  {
    q: 'How far do you travel?',
    a: SERVICE_AREA,
  },
  {
    q: 'Do emergency appointments cost more?',
    a: EMERGENCY_FEE,
  },
  {
    q: 'What payment methods do you accept?',
    a: `We accept ${PAYMENT_METHODS.charAt(0).toLowerCase()}${PAYMENT_METHODS.slice(1)}.`,
  },
]

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Quotes</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">How quotes work</h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            Call or text for a quote. We confirm the final price on-site, before any loading starts.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">What affects the price</h2>
          <ul className="space-y-3 text-gray-700">
            <li><strong>Volume.</strong> How much of the truck the load fills.</li>
            <li><strong>Heavy materials.</strong> Tile, drywall and other dense debris take more effort than light household junk.</li>
            <li><strong>Access.</strong> Stairs, elevators, narrow halls and a long carry from the truck change the job. Photos of the route help.</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mt-6">{SERVICE_AREA}</p>
          <p className="text-gray-700 leading-relaxed mt-4">{EMERGENCY_FEE}</p>
          <p className="text-gray-700 leading-relaxed mt-4">We accept {PAYMENT_METHODS.charAt(0).toLowerCase()}{PAYMENT_METHODS.slice(1)}.</p>
          <CallForPricing dark />
        </div>
      </section>

      <section className="bg-gray-50 px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Questions</h2>
          <FaqList items={faqs} />
        </div>
      </section>

      <QuoteSection
        heading="Get a quote for your load"
        subheading="Call or text for a quote. Send photos and we confirm the price on-site before we start."
      />
    </main>
  )
}
