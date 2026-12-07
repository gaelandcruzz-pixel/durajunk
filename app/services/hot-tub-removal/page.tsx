import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, CityLinks, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: 'Hot Tub Removal Toronto & GTA | DuraJunk' },
  description:
    'Old hot tub taking up the backyard? DuraJunk dismantles and hauls away hot tubs across Toronto & the GTA. Text photos for an upfront price.',
  alternates: { canonical: '/services/hot-tub-removal' },
}

const faqs = [
  {
    q: 'How much does hot tub removal cost?',
    a: 'The price depends on the size of the tub and how it gets out of the yard. Call or text for a quote. Send photos of the tub and the route out. The final price is confirmed on-site. Emergency appointments have an extra fee, disclosed after an in-person inspection.',
  },
  {
    q: 'Do I need to drain the hot tub first?',
    a: 'Yes. Drain the tub before we arrive so it can be moved safely.',
  },
  {
    q: 'Do I need an electrician to disconnect the hot tub?',
    a: 'Most hot tubs are on a dedicated 240-volt circuit. Have a licensed electrician disconnect the power before removal.',
  },
  {
    q: 'Can you remove a hot tub that is built into a deck?',
    a: 'Send photos of the deck and the tub. We will tell you what we can include before we quote. We do not publish a separate decking price.',
  },
  {
    q: 'Does the City of Toronto pick up hot tubs?',
    a: 'No. Hot tubs are not on the City oversized and metal items list for curbside pickup.',
  },
]

export default function HotTubRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/hot-tub-removal#service',
        name: 'Hot Tub Removal',
        serviceType: 'Hot Tub Removal',
        url: 'https://durajunk.ca/services/hot-tub-removal',
        description: 'Above-ground hot tub and spa removal from backyards and patios across Toronto and the GTA.',
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Hot Tub Removal', url: 'https://durajunk.ca/services/hot-tub-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Hot tub removal</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Hot Tub Removal in Toronto and the GTA</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">An unused hot tub takes up the backyard and is too heavy to leave at the curb. DuraJunk removes hot tubs and spas from backyards and patios across Toronto and the GTA. Send photos of the tub and the way out, and we haul it away.</p>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What we remove</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Above-ground hot tubs and spas</li>
            <li>Covers, cover lifters, steps and cabinet panels</li>
            <li>Pumps, heaters and plumbing that are already disconnected</li>
          </ul>
          <p className="mt-3">If a gate is too narrow for the tub to come out whole, tell us. We confirm how the pieces will come out before we quote. We also take down backyard structures such as pergolas and trellises. Sheds, decks, fences and pergolas are light demolition and removal: see <Link href="/services/shed-deck-demolition" className="font-semibold underline">shed, deck, fence and pergola demolition</Link>. Send photos. We don&apos;t handle concrete footings, electrical or gas. See the <Link href="/jobs" className="font-semibold underline">jobs page</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Before we arrive</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Drain the water, ideally the day before. A full tub is too heavy to move.</li>
            <li>Have a licensed electrician disconnect the power. Most tubs are on a 240-volt circuit.</li>
            <li>Set spa chemicals aside. Those are household hazardous waste. Toronto residents can use a City Drop-Off Depot. Hazardous items are handled with licensed disposal partners.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Gates, decks and the curb</h2>
          <p>Gate width, steps and a tub set into a deck change the carry. Photos of the tub and the route out are how we price the job. The City oversized list covers furniture, mattresses, appliances and sheds, not hot tubs. Source: <a className="underline" href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/">City of Toronto – Oversized &amp; Metal Items</a>.</p>
          <p className="mt-3">Scrap metal from pumps and heaters can be recycled. What can&apos;t be recycled is handled with licensed disposal partners.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Across the GTA</h2>
          <CityLinks />
        </section>
      </article>
      <PageEnd heading="Need a hot tub removed?" subheading="Text photos of the tub and the way out. Call or text for a quote. The final price is confirmed on-site." faqs={faqs} />
    </main>
  )
}
