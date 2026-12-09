import type { Metadata } from 'next'
import Link from 'next/link'
import { Phone } from 'lucide-react'
import { PhoneLink, SmsLink } from '../../components/PhoneLink'
import CallForPricing from '../../components/CallForPricing'
import RelatedLinks from '../../components/RelatedLinks'

export const metadata: Metadata = {
  title: 'How Much Does Junk Removal Cost in Brampton? | 2026 Pricing Guide',
  description:
    'What affects a junk removal quote in Brampton: volume, heavy materials, and access. Call or text 905-782-6332. No published prices.',
}

const phone = '905-782-6332'

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Pricing Guide · June 2026</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">How Much Does Junk Removal Cost in Brampton?</h1>
          <p className="text-gray-400 text-lg">A full breakdown of what to expect — by load size, item type, and job complexity.</p>
        </div>
      </section>

      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto prose prose-lg prose-gray">
        <p>If you&apos;ve never hired a junk removal company before, pricing can feel like a mystery. This guide explains what changes the price. Call or text for a quote. The final price is confirmed on-site.</p>

        <h2>How Junk Removal Pricing Works</h2>
        <p>Junk removal is priced by <strong>volume</strong> — how much space your items take up in the truck. It's not priced by weight or by the number of items. This means a single large sectional sofa costs more to remove than five small boxes, simply because it takes up more truck space.</p>
        <p>Most companies (including us) use a truck that holds roughly <strong>15–16 cubic yards</strong> of material. Your job is priced as a fraction of that truck.</p>

        <h2>Call or text for a quote</h2>
        <p>We don&apos;t publish prices. Larger and smaller loads are quoted from photos. Call or text for a quote.</p>
        <CallForPricing />

        <h2>What Affects the Price</h2>
        <h3>1. Volume</h3>
        <p>The biggest factor. The more truck space your items take, the more it costs. Text us photos and we can give you an accurate estimate before we arrive.</p>
        <h3>2. Weight</h3>
        <p>Heavy items like concrete, soil, or large appliances take more effort to load and cost more to dispose of. Most standard household junk isn't affected by this.</p>
        <h3>3. Accessibility</h3>
        <p>Items on the ground floor or in a garage are the easiest to remove. Basement items require carrying up stairs. Upper-floor items require more labour. Call or text for a quote so access is included before we start.</p>
        <h3>4. Type of material</h3>
        <p>Electronics, tires and some appliances have recycling rules in Ontario. Call or text for a quote and tell us what is in the load. The final price is confirmed on-site.</p>
        <h3>5. Same-day vs. scheduled</h3>
        <p>Same-day junk removal is available at standard pricing when slots are open. Scheduling in advance (next-day or later in the week) sometimes gives you more flexibility on timing.</p>

        <h2>Junk Removal vs. Renting a Bin</h2>
        <p>Many people compare junk removal to renting a bin. Here's the difference:</p>
        <ul>
          <li><strong>Bin rental</strong> means you do all the loading yourself, and there are strict rules about what you can put in. Call or text if you want to compare that with a crew.</li>
          <li><strong>Junk removal</strong> means we do all the loading and hauling. No permit needed. No waiting a week. Done in hours.</li>
        </ul>
        <p>For most residential jobs, junk removal is faster, easier, and often comparable in total cost once you factor in your time.</p>

        <h2>How to Get an Accurate Quote</h2>
        <p>The fastest way to get a price is to <SmsLink className="font-bold underline">text photos for a quote</SmsLink>. We&apos;ll respond with a clear, upfront price — no surprises on the day of the job.</p>
        <p>You can also fill out the quote form on this page, or call us directly at <PhoneLink className="font-bold underline">{phone}</PhoneLink>.</p>
        <p>The quote is for our <Link href="/services" className="font-semibold underline">junk removal services</Link>, including <Link href="/service-areas/toronto" className="font-semibold underline">junk removal in Toronto</Link>.</p>

        <h2>Frequently Asked Questions</h2>
        <h3>Is there a minimum charge for junk removal in Brampton?</h3>
        <p>Call or text for a quote. We don&apos;t publish prices. The final price is confirmed on-site. Emergency appointments have an extra fee, disclosed after an in-person inspection.</p>
        <h3>Do you charge extra for heavy items like fridges?</h3>
        <p>Call or text for a quote and tell us about fridges, stoves and washers. The final price is confirmed on-site before we start.</p>
        <h3>What payment methods do you accept?</h3>
        <p>Cash, credit, debit and e-transfer.</p>
        <RelatedLinks
          links={[
            { href: '/services', label: 'Junk removal services' },
            { href: '/service-areas/toronto', label: 'Junk removal in Toronto' },
          ]}
        />
      </article>

      <section className="bg-black text-white px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get an Upfront Quote Today</h2>
          <p className="text-gray-400 mb-8">Text us photos or call for a same-day junk removal quote in Brampton and the GTA.</p>
          <a href={`tel:${phone.replace(/-/g, '')}`} className="inline-flex items-center gap-3 bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300 transition-colors">
            <Phone className="w-5 h-5" /> Call {phone}
          </a>
        </div>
      </section>
    </main>
  )
}
