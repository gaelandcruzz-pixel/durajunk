import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, CityLinks, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { EMERGENCY_FEE, SERVICE_AREA } from '../../lib/site'

export const metadata: Metadata = {
  title: { absolute: 'Shed, Deck, Fence & Pergola Demolition and Removal | DuraJunk' },
  description:
    'Light demolition and removal of sheds, decks, fences and pergolas across the GTA. Send photos. We do not handle concrete footings, electrical or gas. Call or text for a quote.',
  alternates: { canonical: '/services/shed-deck-demolition' },
}

const faqs = [
  {
    q: 'What do you demolish and remove?',
    a: 'DuraJunk does light demolition and removal of sheds, decks, fences and pergolas. Send photos of the structure, how it is attached, and the path to where the truck can park.',
  },
  {
    q: 'Do you remove concrete footings, electrical or gas?',
    a: 'No. We do not handle concrete footings, electrical or gas. Send photos and we will tell you what we can take before we quote.',
  },
  {
    q: 'How much does shed, deck, fence or pergola removal cost?',
    a: `Call or text for a quote. The final price is confirmed on-site. Send photos before we quote. ${SERVICE_AREA} ${EMERGENCY_FEE}`,
  },
  {
    q: 'What photos should I send?',
    a: 'Send photos of the whole structure, close-ups of how it is fastened, and the route from the structure to the truck. That is how we see the job before we give a price.',
  },
]

export default function ShedDeckDemolitionPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/shed-deck-demolition#service',
        name: 'Shed, Deck, Fence and Pergola Demolition and Removal',
        serviceType: 'Shed, Deck, Fence and Pergola Demolition',
        url: 'https://durajunk.ca/services/shed-deck-demolition',
        description: 'Light demolition and removal of sheds, decks, fences and pergolas. Send photos. Concrete footings, electrical and gas are not included.',
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Shed, Deck, Fence and Pergola Demolition', url: 'https://durajunk.ca/services/shed-deck-demolition' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Light demolition</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Shed, Deck, Fence &amp; Pergola Demolition and Removal</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">DuraJunk does light demolition and removal of sheds, decks, fences and pergolas. Send photos of the structure and how it is attached, and we will tell you what we can take before we quote.</p>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What we take down and haul away</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Wood and metal sheds</li>
            <li>Decks</li>
            <li>Fences</li>
            <li>Pergolas</li>
          </ul>
          <p className="mt-3">This is light demolition and removal. We take the structure apart and haul the pieces away. Send photos of the whole structure, close-ups of how it is fastened, and the path to where the truck can park.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What we don&apos;t handle</h2>
          <p>We don&apos;t handle concrete footings, electrical or gas. If any of those are part of the structure, say so in the photos and we will tell you what we can take before we quote.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">How a quote works</h2>
          <p>Call or text for a quote. The final price is confirmed on-site. {SERVICE_AREA}</p>
          <p className="mt-3">Call or text photos, or use the form on this page. Related hauling: <Link href="/services/construction-debris-removal" className="font-semibold underline">construction and renovation debris</Link> and <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Across the GTA</h2>
          <CityLinks />
        </section>
      </article>
      <PageEnd heading="Need a shed, deck, fence or pergola removed?" subheading="Send photos of the structure and how it is attached. Call or text for a quote. The final price is confirmed on-site." faqs={faqs} />
    </main>
  )
}
