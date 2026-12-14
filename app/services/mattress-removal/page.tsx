import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, PhoneLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

const DESCRIPTION =
  'Mattress pickup, disposal and recycling across Toronto and the GTA. We carry mattresses and box springs out of homes and condos. Free quote.'

export const metadata: Metadata = {
  title: { absolute: 'Mattress Removal & Disposal Toronto & GTA | DuraJunk' },
  description: DESCRIPTION,
  alternates: { canonical: '/services/mattress-removal' },
}

const faqs = [
  {
    q: 'How does mattress pickup work?',
    a: 'Send a photo, get a free quote before any work starts, and pick a time. We carry the mattress out, load it and take it away. Same-day service is available within 100 km of Toronto.',
  },
  {
    q: 'Can I put a mattress out for City of Toronto pickup?',
    a: "If you live in a house with City curbside collection, yes. Mattresses are picked up as oversized items beside your garbage bin on garbage day. Condos and apartments with private collection aren't eligible.",
  },
  {
    q: 'Do you take box springs and bed frames too?',
    a: 'Yes, along with headboards, futons, crib mattresses and full bedroom sets.',
  },
  {
    q: 'Will my mattress be recycled?',
    a: 'When mattress recyclers are available, yes. Mattresses in good, clean condition may sometimes be donated.',
  },
  {
    q: 'Can you take a mattress with bed bugs?',
    a: 'Yes. Tell us before we arrive so we can plan the pickup.',
  },
  {
    q: 'Can you remove a mattress from a condo?',
    a: "Yes. Reserve your building's service elevator or loading dock first and tell us the window.",
  },
]

export default function MattressRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/mattress-removal#service',
        name: 'Mattress Removal in Toronto and the GTA',
        serviceType: 'Mattress Removal in Toronto and the GTA',
        url: 'https://durajunk.ca/services/mattress-removal',
        description: DESCRIPTION,
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Mattress Removal in Toronto and the GTA', url: 'https://durajunk.ca/services/mattress-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Service</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Mattress Removal in Toronto and the GTA</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
        <p className="my-4">An old mattress is too big for a car, heavy to carry alone, and hard to get down a narrow staircase. DuraJunk picks up mattresses, box springs and bed frames from homes, condos and apartments across Toronto and the GTA. Text a photo to <PhoneLink className="font-bold underline underline-offset-2" /> for a free quote. We carry it out and haul it away, and same-day pickup is available anywhere within 100 km of Toronto.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Mattress pickup, step by step</h2>
        <ol className="list-decimal pl-5 space-y-2 my-4">
          <li><strong>Send a photo.</strong> Text <PhoneLink className="font-bold underline underline-offset-2" />, email <EmailLink className="font-bold underline underline-offset-2" /> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. Mention the floor and any stairs or elevators.</li>
          <li><strong>Get a free quote.</strong> We quote before any work starts.</li>
          <li><strong>Pick a time.</strong> We offer same-day and next-day pickup, 8am to 10pm, 7 days a week.</li>
          <li><strong>We carry it out.</strong> We accept cash, credit, debit and e-transfer.</li>
        </ol>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Mattresses and bedding we remove</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li>Twin, double, queen and king mattresses</li>
          <li>Box springs and foundations</li>
          <li>Bed frames and headboards</li>
          <li>Futons and sofa bed mattresses</li>
          <li>Crib mattresses</li>
          <li>Adjustable bed bases</li>
          <li>Full bedroom sets: mattress, box spring, frame and dresser</li>
        </ul>
        <p className="my-4">Replacing a bed? We can take the mattress, box spring, frame and other bedroom furniture in the same pickup.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Mattress disposal options in Toronto</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>City curbside (houses only).</strong> Mattresses and box springs are on the City&apos;s oversized-item list. Set them beside your garbage bin on garbage day. No appointment or tag is needed. Condos and apartments with private waste collection aren&apos;t eligible.</li>
          <li><strong>City drop-off.</strong> You can take a mattress to the Commissioners Transfer Station (400 Commissioners Street) or the Dufferin Transfer Station (35 Vanley Crescent, North York). A fee applies at the City&apos;s sites.</li>
          <li><strong>DuraJunk.</strong> The better choice when the mattress is upstairs, in a basement or in a condo, when you don&apos;t have a vehicle, or when you need it gone on a set day.</li>
        </ul>
        <p className="my-4">Sources: City of Toronto, <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">Oversized and Metal Items</a>; <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/drop-off-depots/accepted-items/" className="underline" target="_blank" rel="noopener noreferrer">Items Accepted at Drop-Off Depots</a>; <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/apartments-condos-co-ops/opt-in-or-out-of-city-collection-services/" className="underline" target="_blank" rel="noopener noreferrer">Opt In or Out of City Collection Services</a>. Brampton or Mississauga? See <Link href="/blog/mattress-disposal-brampton" className="font-semibold underline">mattress disposal in Brampton</Link> for Peel Region&apos;s rules.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Mattress recycling and donation</h2>
        <p className="my-4">Mattresses are highly recyclable. Steel springs, foam and fabric can be recovered. When mattress recyclers are available, that&apos;s where we take them. Most charities only accept mattresses that are clean, unstained and free of pests, so most mattresses being replaced can&apos;t be donated. If yours is in good shape, tell us and we&apos;ll set it aside. We donate and recycle salvageable items.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Bed bugs</h2>
        <p className="my-4">We remove mattresses with bed bugs. Tell us before we arrive so we can plan the pickup. The City asks residents to wrap infested mattresses completely in plastic before setting them out.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Getting a mattress out of a tight space</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li>Clear the hallway and stairs before we arrive.</li>
          <li>Standing a mattress on its side helps with doorways.</li>
          <li>In a condo, reserve the service elevator and tell us the window.</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where we pick up mattresses</h2>
        <p className="my-4">We pick up mattresses across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/scarborough" className="font-semibold underline">Scarborough</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link>, <Link href="/service-areas/hamilton" className="font-semibold underline">Hamilton</Link> and <Link href="/service-areas" className="font-semibold underline">all service areas</Link> within 100 km of Toronto. Clearing a whole home? See <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate cleanouts</Link>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} faqHeading="Questions about mattress removal" />
    </main>
  )
}
