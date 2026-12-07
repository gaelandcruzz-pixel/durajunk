import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, CityLinks, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: 'Construction & Renovation Debris Removal Toronto | DuraJunk' },
  description:
    'Drywall, lumber, tile and old cabinets hauled away after your renovation in Toronto & the GTA. We load and remove it. Text photos for an upfront price.',
  alternates: { canonical: '/services/construction-debris-removal' },
}

const faqs = [
  {
    q: 'How much does renovation debris removal cost?',
    a: 'Pricing is based on volume and weight. Heavy materials such as tile and drywall are quoted with the load. Call or text for a quote. Text us photos. The final price is confirmed on-site. Emergency appointments have an extra fee, disclosed after an in-person inspection.',
  },
  {
    q: 'Does the City of Toronto pick up renovation debris at the curb?',
    a: 'No. The City directs residents to take construction and renovation waste to a Drop-Off Depot or use a private company.',
  },
  {
    q: 'Do you remove drywall and old flooring?',
    a: 'Yes. We remove drywall, plaster, old flooring, tile, lumber, cabinets and fixtures.',
  },
  {
    q: 'Can you remove debris with asbestos?',
    a: 'No. If you suspect asbestos, it needs to be tested and removed by a licensed contractor before we can haul debris from that area.',
  },
  {
    q: 'Do you load the debris, or do I have to?',
    a: 'We load it. Our two-person crew carries and loads the debris from wherever it is.',
  },
]

export default function ConstructionDebrisPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/construction-debris-removal#service',
        name: 'Construction and Renovation Debris Removal',
        serviceType: 'Renovation Debris Removal',
        url: 'https://durajunk.ca/services/construction-debris-removal',
        description: 'Drywall, lumber, tile, flooring and cabinet removal after renovations across Toronto and the GTA.',
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Construction Debris Removal', url: 'https://durajunk.ca/services/construction-debris-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Renovation debris</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Construction and Renovation Debris Removal in Toronto and the GTA</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">When the renovation is finished, the drywall, lumber, tile and old cabinets are still in the garage. DuraJunk loads and hauls that debris from homes, condos and job sites across Toronto and the GTA.</p>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What we remove</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Drywall, plaster, lumber, trim and baseboards</li>
            <li>Ceramic and porcelain tile</li>
            <li>Hardwood, laminate, vinyl and carpet with underpad</li>
            <li>Cabinets, countertops, sinks, toilets and tubs</li>
            <li>Doors, windows and non-asbestos insulation</li>
            <li>Bags and boxes of mixed renovation waste</li>
          </ul>
          <p className="mt-3">We load from inside the house, basement, garage, driveway or yard. You don&apos;t rent a bin or make depot runs.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Materials we can&apos;t take</h2>
          <p>If you suspect asbestos in floor tiles, ceiling tiles, insulation or pipe wrap, it needs to be tested and removed by a licensed contractor before we haul debris from that area. Lead paint that was disturbed needs proper containment. Hazardous items such as paint, solvents and chemicals are handled with licensed disposal partners. Toronto residents can also use a City Drop-Off Depot for household hazardous waste.</p>
          <p className="mt-3">Concrete, brick, soil and stone are not on this list. Text photos and we will tell you whether we can take them before we quote.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Toronto rules and bins</h2>
          <p>The City does not pick up renovation waste such as drywall, lumber, cabinets and tile at the curb. Residents are directed to a Drop-Off Depot or a private company. Depot fees apply, and concrete, bricks, soil, stone and asphalt are not accepted there. Sources: <a className="underline" href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/">Oversized &amp; Metal Items</a> and <a className="underline" href="https://www.toronto.ca/services-payments/recycling-organics-garbage/drop-off-depots/accepted-items/">items accepted at Drop-Off Depots</a>.</p>
          <p className="mt-3">A bin can make sense if debris piles up for weeks and you load it yourself. Junk removal fits a single cleanup at the end of a bathroom, kitchen or basement job. More in our <Link href="/blog/renovation-debris-removal-gta" className="font-semibold underline">renovation debris guide</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Across the GTA</h2>
          <CityLinks />
          <p className="mt-4">If the job is a shed, deck, fence or pergola, we do light demolition and haul the pieces away. See <Link href="/services/shed-deck-demolition" className="font-semibold underline">shed, deck, fence and pergola demolition</Link>. Send photos of the structure and how it is attached. We don&apos;t handle concrete footings, electrical or gas.</p>
          <p className="mt-4">Related: <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>.</p>
        </section>
      </article>
      <PageEnd heading="Need renovation debris removed?" subheading="Text photos for a fast quote. Call or text for a quote. The final price is confirmed on-site." faqs={faqs} />
    </main>
  )
}
