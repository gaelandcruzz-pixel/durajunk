import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Ajax | Same-Day Service & Cleanouts | DuraJunk" },
  description:
    "Ajax junk removal from Pickering Village to Nottingham. Furniture, appliances, garage cleanouts and renovation debris. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/ajax' },
}

const faqs = [
  {
    "q": "Do I need an appointment for furniture pickup in Ajax?",
    "a": "No. In Ajax, Durham Region picks up furniture and large items on your regular biweekly garbage collection day without an appointment, up to two items per pickup."
  },
  {
    "q": "How do I book an appliance pickup in Ajax?",
    "a": "Durham Region only picks up metal goods and appliances by appointment. You can book with the Region's waste collection calendar tool, the mobile app, or by calling 311. DuraJunk can also pick up appliances from inside your home."
  },
  {
    "q": "Will the Region collect renovation debris in Ajax?",
    "a": "No. Durham Region does not collect renovation material such as cabinetry, lumber, drywall, doors, carpet or underlay."
  },
  {
    "q": "Do you offer same-day junk removal in Ajax?",
    "a": "Yes, DuraJunk offers same-day service in Ajax. Send us photos by text early in the day to ask about a same-day pickup."
  },
  {
    "q": "Do you take apart sheds and decks in Ajax?",
    "a": "Yes. We take apart outdoor structures such as sheds, pergolas, trellises and decks and haul the material away."
  }
]

export default function AjaxPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/ajax#service',
        name: "Junk Removal in Ajax, Ontario",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/ajax',
        description: "Ajax junk removal from Pickering Village to Nottingham. Furniture, appliances, garage cleanouts and renovation debris. Call or text for a free quote.",
        area: { '@type': 'City', name: "Ajax" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Ajax, Ontario", url: 'https://durajunk.ca/service-areas/ajax' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">ajax</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Ajax, Ontario</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Ajax is the eastern edge of DuraJunk's service area, which runs from Hamilton to Ajax and north to Barrie. The town mixes the historic streets of Pickering Village, the downtown core near the GO station and lakeside neighbourhoods such as Duffins Bay, with newer subdivisions further north. We remove furniture, appliances, mattresses, garage and basement clutter and renovation debris across Ajax, and we offer same-day service. Text photos to (905) 782-6332 for a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Ajax neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Pickering Village</strong>, the older village area in west Ajax with heritage homes</li><li><strong>Downtown Ajax</strong>, the central area near Ajax GO station</li><li><strong>Duffins Bay</strong>, a waterfront neighbourhood in the southwest</li><li><strong>Applecroft and Southwood</strong>, established residential neighbourhoods</li><li><strong>Nottingham and Carruthers Creek</strong>, newer neighbourhoods in east Ajax</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Heritage homes, established streets and newer builds</h3>
          <p className="my-4"><strong>Older homes in Pickering Village.</strong> Heritage homes can have narrow staircases, older basements and detached garages. Clearing a basement or garage in these homes often means working around tight spaces, and our two-person crew does the heavy lifting.</p>
          <p className="my-4"><strong>Established neighbourhoods like Applecroft and Southwood.</strong> As families grow and homes are updated, furniture gets replaced, appliances wear out and basements fill with stored belongings. Single-item pickups and <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> are common jobs here.</p>
          <p className="my-4"><strong>Newer east Ajax neighbourhoods.</strong> In Nottingham and Carruthers Creek, newer houses often come with finished basements and backyard features such as sheds and hot tubs. When those reach the end of their life, we take apart sheds, pergolas and decks, and offer <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link>.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Durham Region's large-item collection in Ajax</h3>
          <p className="my-4">Ajax shares Durham Region's curbside waste program with Pickering, but the details are worth spelling out for Ajax residents:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>In Ajax, <strong>furniture and large items are picked up on your regular biweekly garbage collection day</strong>, and <strong>you don't need to make an appointment</strong>. The limit is <strong>two items per pickup</strong>, collected by a separate truck from your garbage bags. (<a href="https://www.durham.ca/living-here/garbage-green-bin-and-other-collection/curbside-collection/furniture-and-large-item-collection/" className="underline" target="_blank" rel="noopener noreferrer">Durham Region: Furniture and Large Item Collection</a>)</li><li><strong>Metal goods</strong>, including fridges, freezers, stoves, washers and dryers, <strong>are only picked up by appointment</strong>. Book with the Region's waste collection calendar tool, the mobile app, or by calling 311. (<a href="https://www.durham.ca/living-here/garbage-green-bin-and-other-collection/curbside-collection/metal-goods/" className="underline" target="_blank" rel="noopener noreferrer">Durham Region: Metal Goods</a>)</li><li>Durham Region <strong>does not collect renovation material</strong> such as cabinetry, lumber, drywall, doors, carpet or underlay. (<a href="https://www.durham.ca/living-here/garbage-green-bin-and-other-collection/curbside-collection/garbage/" className="underline" target="_blank" rel="noopener noreferrer">Durham Region: Garbage</a>)</li></ul>
          <p className="my-4">So in Ajax, a couch may be picked up on garbage day if it's one of only two items, but a fridge needs a booked appointment, and renovation debris won't be collected at all. If you have a mix of all three, we can take everything in a single visit.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Ajax</h3>
          <p className="my-4">For Ajax homes we offer <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link> for couches, dressers and dining sets, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> for fridges, stoves, washers and dryers, and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>. Larger projects are covered by <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link> and <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>. For backyards, we offer <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas. Carpet removal and storage unit cleanouts are also available.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">We charge by volume, based on how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or fill out the <Link href="/contact" className="font-semibold underline">online quote form</Link>. Our hours are 8am–10pm, 7 days a week, and DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Ajax borders <Link href="/service-areas/pickering" className="font-semibold underline">Pickering</Link> to the west. We also serve <Link href="/service-areas/scarborough" className="font-semibold underline">Scarborough</Link> and <Link href="/service-areas/markham" className="font-semibold underline">Markham</Link> further west, and <Link href="/service-areas/whitby" className="font-semibold underline">Whitby</Link> to the east. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Need junk removed in Ajax?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Emergency appointments have an extra fee, disclosed after an in-person inspection.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
