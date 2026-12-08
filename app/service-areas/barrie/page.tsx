import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Barrie | Furniture & Appliances | DuraJunk" },
  description:
    "Barrie junk removal for furniture, appliances and renovation debris the city won't collect at the curb. Same-day service. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/barrie' },
}

const faqs = [
  {
    "q": "Does Barrie collect furniture or appliances at the curb?",
    "a": "No. The City of Barrie says bulky items such as furniture, appliances, and construction and renovation wastes will not be collected by the curbside waste contractors. They can be taken to the Barrie Landfill for a fee, donated, or set out on Curbside Giveaway Days."
  },
  {
    "q": "Where is the Barrie Landfill?",
    "a": "The Barrie Landfill is at 272 Ferndale Drive North. The City says bulk items can be brought there for a fee."
  },
  {
    "q": "Can renovation debris go out with Barrie garbage collection?",
    "a": "No. The City lists construction and renovation wastes among the bulky items that won't be collected by the curbside waste contractors."
  },
  {
    "q": "Do you offer same-day junk removal in Barrie?",
    "a": "Yes. We offer same-day service in Barrie. Call or text us early in the day to ask about same-day availability for your address."
  },
  {
    "q": "Do you remove hot tubs in Barrie?",
    "a": "We offer hot tub removal. Text us photos of the tub and the way out of your yard and we'll send you a free quote."
  }
]

export default function BarriePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/barrie#service',
        name: "Junk Removal in Barrie, Ontario",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/barrie',
        description: "Barrie junk removal for furniture, appliances and renovation debris the city won't collect at the curb. Same-day service. Call or text for a free quote.",
        area: { '@type': 'City', name: "Barrie" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Barrie, Ontario", url: 'https://durajunk.ca/service-areas/barrie' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">barrie</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Barrie, Ontario</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">Barrie sits on the western shore of Kempenfelt Bay and is the northern end of DuraJunk's service area, which runs from Hamilton to Ajax and north to Barrie. We remove furniture, appliances, renovation debris and household clutter from homes across the city, from the historic streets of Allandale to the newer neighbourhoods in the south end. Text photos of your items to (905) 782-6332 and we'll send a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Barrie neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Downtown Barrie</strong>, near the waterfront, with shops, condos and older homes</li><li><strong>Allandale</strong>, a historic neighbourhood close to the waterfront and downtown</li><li><strong>Letitia Heights and Sunnidale</strong>, established central areas with mature trees</li><li><strong>Holly</strong>, a family-oriented area with parks and a community centre</li><li><strong>Ardagh Bluffs</strong>, newer homes near nature trails in the west end</li><li><strong>Painswick and Hewitt's</strong>, newer south-end neighbourhoods near Barrie South GO</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">No curbside pickup for bulky items in Barrie</h3>
          <p className="my-4">Unlike the GTA regions to the south, Barrie doesn't collect bulky items at the curb at all. Its garbage collection page answers "How can I dispose of a bulky item?" this way: "Bulky items such as furniture, appliances, and construction and renovation wastes will NOT be collected by the curbside waste contractors." The City suggests bringing them to the Barrie Landfill at 272 Ferndale Drive North for a fee, donating to a local charity, or using Curbside Giveaway Days, which take place twice a year. (<a href="https://www.barrie.ca/services-payments/garbage-recycling-organics/curbside-collection/garbage" className="underline" target="_blank" rel="noopener noreferrer">City of Barrie: Garbage Collection</a>)</p>
          <p className="my-4">The City's furniture and building materials page says the same: "There is no curbside collection for furniture or building materials." (<a href="https://www.barrie.ca/city-services/garbage-recycling-organics/waste-item-lookup-tool/furniture-building-materials" className="underline" target="_blank" rel="noopener noreferrer">City of Barrie: Furniture &amp; Building Materials</a>)</p>
          <p className="my-4">That means a Barrie homeowner with an old couch, a broken fridge or a pile of renovation debris has to load it into a vehicle, drive it to the landfill and pay the disposal fee, or arrange a pickup. We carry items out from wherever they are in your home and haul them away, so you don't need a truck of your own.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Housing and common jobs in Barrie</h3>
          <p className="my-4"><strong>Older homes downtown and in Allandale.</strong> Older houses often have basements and attics full of stored belongings. Whole-house jobs, such as a move or clearing a family home, are covered by our <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>.</p>
          <p className="my-4"><strong>Established areas like Sunnidale and Letitia Heights.</strong> As these homes age, kitchens and bathrooms get renovated and garages fill with things that no longer get used. <Link href="/services/construction-debris-removal" className="font-semibold underline">Construction debris removal</Link> and <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> are common jobs here.</p>
          <p className="my-4"><strong>Newer south-end neighbourhoods.</strong> Painswick and Hewitt's have newer homes, and moves into them bring packaging, old furniture that doesn't fit the new space, and appliances being replaced.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Barrie</h3>
          <p className="my-4">Our services for Barrie homes include <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link> for couches, dressers and bed frames, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> for fridges, freezers, stoves and washers, and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>. For backyards, we offer <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link>, where we take apart old sheds, decks, fences and pergolas. Carpet removal and storage unit cleanouts are also available.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing, service area and booking</h3>
          <p className="my-4">We price by volume, based on how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4"><strong>Service area:</strong> We serve up to 100 km from Toronto, with same-day service available anywhere in that area. Barrie is within that area, and same-day service is available here.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or fill out the <Link href="/contact" className="font-semibold underline">quote form</Link>. Our hours are 8am–10pm, 7 days a week, and DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Barrie is north of <Link href="/service-areas/bradford" className="font-semibold underline">Bradford</Link>, <Link href="/service-areas/newmarket" className="font-semibold underline">Newmarket</Link> and <Link href="/service-areas/aurora" className="font-semibold underline">Aurora</Link> along Highway 400. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Clearing out in Barrie?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Emergency appointments have an extra fee, disclosed after an in-person inspection.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
