import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Pickering | Furniture & Appliances | DuraJunk" },
  description:
    "Pickering junk removal for homes in Bay Ridges, Liverpool, Seaton and more. Furniture, appliances and cleanouts. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/pickering' },
}

const faqs = [
  {
    "q": "How many large items will Durham Region pick up in Pickering?",
    "a": "Durham Region picks up furniture and large items on your regular biweekly garbage collection day, with no appointment, and takes up to two items per pickup."
  },
  {
    "q": "Do I need to book an appliance pickup in Pickering?",
    "a": "Yes. Durham Region only picks up metal goods and appliances by appointment, booked with its waste collection calendar tool, mobile app or 311. DuraJunk can pick up appliances from inside your home instead."
  },
  {
    "q": "Does Durham Region collect renovation debris at the curb?",
    "a": "No. The Region says it does not collect renovation material such as cabinetry, lumber, drywall, doors, carpet or underlay."
  },
  {
    "q": "Do you offer same-day junk removal in Pickering?",
    "a": "Yes. Same-day service is available. Call or text us in the morning to check whether we can come to your Pickering address the same day."
  },
  {
    "q": "How much does junk removal cost in Pickering?",
    "a": "Pricing is based on how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  }
]

export default function PickeringPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/pickering#service',
        name: "Junk Removal in Pickering",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/pickering',
        description: "Pickering junk removal for homes in Bay Ridges, Liverpool, Seaton and more. Furniture, appliances and cleanouts. Call or text for a free quote.",
        area: { '@type': 'City', name: "Pickering" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Pickering", url: 'https://durajunk.ca/service-areas/pickering' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">pickering</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Pickering</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Pickering is the first Durham Region city east of Toronto, with lakeside communities in the south, established subdivisions in the middle and the growing Seaton area in the north. DuraJunk serves Pickering as part of our service area, which runs from Hamilton to Ajax and north to Barrie. We haul away furniture, appliances, garage clutter and renovation debris, and we offer same-day service. Send photos by text to (905) 782-6332 for a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pickering neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Bay Ridges and West Shore</strong>, established waterfront communities south of Highway 401</li><li><strong>Liverpool and Amberlea</strong>, central family neighbourhoods with detached homes and townhomes</li><li><strong>Dunbarton</strong>, an established west-end neighbourhood of larger detached homes</li><li><strong>Rosebank</strong>, a quieter area near the Rouge Valley and the Toronto border</li><li><strong>Duffin Heights and Seaton</strong>, newer communities in north Pickering</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Lakeside homes, family subdivisions and new communities</h3>
          <p className="my-4"><strong>Waterfront homes in Bay Ridges and West Shore.</strong> Older lakeside homes often have basements, sheds and garages where decades of belongings pile up. Shed cleanouts and basement clear-outs are common, and we take apart old sheds and haul the lumber away.</p>
          <p className="my-4"><strong>Established family areas like Liverpool and Amberlea.</strong> These homes see regular renovations and furniture upgrades. When a basement is finished or a kitchen replaced, the old materials and fixtures have to go somewhere, and Durham Region doesn't collect renovation material at the curb (see below).</p>
          <p className="my-4"><strong>New homes in Seaton and Duffin Heights.</strong> Moving into a new home brings packaging, cardboard and furniture that didn't make the move. We can clear the leftover packaging and old items from your new place or your previous one.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Durham Region's large-item rules in Pickering</h3>
          <p className="my-4">Durham Region handles curbside waste collection in Pickering:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Furniture and large items</strong> are picked up <strong>on your regular biweekly garbage collection day, with no appointment</strong>. The Region collects <strong>up to two items per pickup</strong>, and a separate truck collects them. (<a href="https://www.durham.ca/living-here/garbage-green-bin-and-other-collection/curbside-collection/furniture-and-large-item-collection/" className="underline" target="_blank" rel="noopener noreferrer">Durham Region: Furniture and Large Item Collection</a>)</li><li><strong>Metal goods and appliances</strong> are picked up <strong>by appointment only</strong>, booked with the waste collection calendar tool, the mobile app or 311. There's no item limit for metal goods. (<a href="https://www.durham.ca/living-here/garbage-green-bin-and-other-collection/curbside-collection/metal-goods/" className="underline" target="_blank" rel="noopener noreferrer">Durham Region: Metal Goods</a>)</li><li><strong>Renovation material</strong> such as cabinetry, lumber, drywall, doors, carpet or underlay is <strong>not collected</strong> with garbage. (<a href="https://www.durham.ca/living-here/garbage-green-bin-and-other-collection/curbside-collection/garbage/" className="underline" target="_blank" rel="noopener noreferrer">Durham Region: Garbage</a>)</li></ul>
          <p className="my-4">Two large items every other week can go quickly when you're clearing a whole basement, and appliances need a booking. We carry items out from inside your home, including upstairs bedrooms and basements, and take the whole load in one trip.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Pickering</h3>
          <p className="my-4">Pickering residents call us for <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>, as well as <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>. For renovations, we offer <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, and for whole-home jobs we offer <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>. We also remove hot tubs through <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link>, and offer <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas, plus carpet and storage units.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">Junk removal is priced by how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. We're open 8am–10pm, 7 days a week. DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Pickering is next to <Link href="/service-areas/ajax" className="font-semibold underline">Ajax</Link> to the east and <Link href="/service-areas/scarborough" className="font-semibold underline">Scarborough</Link> to the west, with <Link href="/service-areas/markham" className="font-semibold underline">Markham</Link> to the north. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Got junk in Pickering?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
