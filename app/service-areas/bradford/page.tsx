import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Bradford | Furniture & Appliances | DuraJunk" },
  description:
    "Bradford junk removal for downtown homes, newer subdivisions and Bond Head. Furniture, appliances and cleanouts. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/bradford' },
}

const faqs = [
  {
    "q": "How do I book bulky-item pickup in Bradford?",
    "a": "Bulky collection in Bradford West Gwillimbury is run by the County of Simcoe. It's available year-round by appointment only, booked by calling Service Simcoe at 1-800-263-3199."
  },
  {
    "q": "How much does Simcoe County's bulky collection cost?",
    "a": "The County of Simcoe charges a fee for every five items, and additional fees apply for mattresses, box springs and CFC appliances such as fridges. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Is there a weight limit for bulky items in Bradford?",
    "a": "Yes. The County lists overweight or oversized items, meaning more than 68 kg (150 lb) per item, among the things not to include in bulky collection."
  },
  {
    "q": "What areas do you serve?",
    "a": "We serve up to 100 km from Toronto, with same-day service available anywhere in that area. Bradford is within that area."
  },
  {
    "q": "Do you offer same-day junk removal in Bradford?",
    "a": "Yes, we offer same-day service. Text us photos early in the day to ask about same-day availability in Bradford."
  }
]

export default function BradfordPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/bradford#service',
        name: "Junk Removal in Bradford, Ontario",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/bradford',
        description: "Bradford junk removal for downtown homes, newer subdivisions and Bond Head. Furniture, appliances and cleanouts. Call or text for a free quote.",
        area: { '@type': 'City', name: "Bradford" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Bradford, Ontario", url: 'https://durajunk.ca/service-areas/bradford' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">bradford</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Bradford, Ontario</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">Bradford, in the Town of Bradford West Gwillimbury, sits on Highway 400 between Newmarket and Barrie, with an older downtown along Holland Street, newer family subdivisions and rural areas such as Bond Head. DuraJunk serves Bradford as part of our service area, which runs from Hamilton to Ajax and north to Barrie. We remove furniture, appliances, renovation debris and household clutter, and we offer same-day service. Text photos to (905) 782-6332 for a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Bradford neighbourhoods and communities</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Downtown Bradford</strong>, around Holland Street, with older homes, shops and Bradford GO on the Barrie line</li><li><strong>Henderson</strong>, an established area with larger lots and mature trees</li><li><strong>Summerlyn</strong>, a newer family subdivision in the northwest</li><li><strong>Bond Head</strong>, a historic hamlet west of Highway 400 with country-style and estate homes</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Older homes, new subdivisions and rural properties</h3>
          <p className="my-4"><strong>Downtown and Henderson.</strong> Older homes near Holland Street often have basements and detached garages. Clearing out stored furniture, old appliances and years of household clutter is a common reason to call us, and our two-person crew handles the heavy lifting.</p>
          <p className="my-4"><strong>Newer subdivisions like Summerlyn.</strong> Moves into new homes leave behind packaging and furniture from the old place. Our <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> can clear a packed garage once the boxes are unpacked.</p>
          <p className="my-4"><strong>Bond Head and rural properties.</strong> Rural homes can have barns, sheds and outbuildings with stored items. We take apart old sheds, pergolas and decks and haul the material away, and our <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> cover whole-property jobs.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Simcoe County's booked bulky-item collection in Bradford</h3>
          <p className="my-4">The County of Simcoe provides waste collection for Bradford West Gwillimbury, including its bulky-item service:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>By appointment, for a fee.</strong> Bulky collection is available year-round <strong>by appointment only</strong>, and the cost is <strong>a fee for every five items</strong>. You book by calling Service Simcoe at 1-800-263-3199. (<a href="https://simcoe.ca/residents/organics-recycling-and-garbage/special-collections/bulky-items/" className="underline" target="_blank" rel="noopener noreferrer">Simcoe County: Bulky Items</a>)</li><li><strong>Extra fees for some items.</strong> Additional fees apply for mattresses, box springs and CFC appliances such as fridges. (<a href="https://simcoe.ca/residents/organics-recycling-and-garbage/special-collections/bulky-items/" className="underline" target="_blank" rel="noopener noreferrer">Simcoe County: Bulky Items</a>)</li><li><strong>Weight limit.</strong> Overweight or oversized items, meaning anything over <strong>68 kg (150 lb) per item</strong>, are on the County's "do not include" list. (<a href="https://simcoe.ca/residents/organics-recycling-and-garbage/special-collections/bulky-items/" className="underline" target="_blank" rel="noopener noreferrer">Simcoe County: Bulky Items</a>)</li><li><strong>Booking details.</strong> Payment and a list of the items to be collected are required when you book, and items must be at the curb by 7 a.m. on the scheduled day. (<a href="https://simcoe.ca/residents/organics-recycling-and-garbage/special-collections/bulky-items/" className="underline" target="_blank" rel="noopener noreferrer">Simcoe County: Bulky Items</a>)</li></ul>
          <p className="my-4">Paying per booking, listing every item in advance and getting everything to the curb can be a lot to manage. We pick up from inside your home, including heavy pieces, and give you one clear price for the whole load.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Bradford</h3>
          <p className="my-4">Bradford residents can book <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link> for single items. For projects, we offer <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> and <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>, plus <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">Our prices are based on volume, meaning how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">For a quote, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or complete the <Link href="/contact" className="font-semibold underline">quote form</Link>. We're available 8am–10pm, 7 days a week, and DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Bradford is north of <Link href="/service-areas/newmarket" className="font-semibold underline">Newmarket</Link> and south of <Link href="/service-areas/barrie" className="font-semibold underline">Barrie</Link> along Highway 400. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Need junk removed in Bradford?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
