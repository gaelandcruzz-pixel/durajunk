import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Burlington | Homes & Condos | DuraJunk" },
  description:
    "Burlington junk removal from Aldershot to Alton Village. Furniture, appliances, estate cleanouts and renovation debris. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/burlington' },
}

const faqs = [
  {
    "q": "How many bulk items can I put out in Burlington?",
    "a": "Halton Region collects bulk waste once every other week with your garbage, up to 3 items. Additional items will not be collected."
  },
  {
    "q": "How do I get an old appliance picked up in Burlington?",
    "a": "Halton's metal and appliance collection is by appointment only, and collection may take 2–3 weeks from the date of the request. DuraJunk can pick up appliances from inside your home instead."
  },
  {
    "q": "Is renovation debris collected as bulk waste in Burlington?",
    "a": "No. Halton lists building and demolition debris among the materials not accepted as bulk waste."
  },
  {
    "q": "Do you offer same-day junk removal in Burlington?",
    "a": "Yes, we offer same-day service in Burlington. Text photos of your items to (905) 782-6332 early in the day and ask about same-day pickup."
  },
  {
    "q": "Can you pick up junk from a downtown Burlington condo?",
    "a": "Yes. Book your building's service elevator first and tell us the time window when you ask for a quote, and we'll carry items out from your unit."
  }
]

export default function BurlingtonPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/burlington#service',
        name: "Junk Removal in Burlington",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/burlington',
        description: "Burlington junk removal from Aldershot to Alton Village. Furniture, appliances, estate cleanouts and renovation debris. Call or text for a free quote.",
        area: { '@type': 'City', name: "Burlington" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Burlington", url: 'https://durajunk.ca/service-areas/burlington' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">burlington</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Burlington</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Burlington sits on Lake Ontario between Oakville and Hamilton, with a growing downtown of condo towers, established neighbourhoods along the lake and newer subdivisions in the north end. DuraJunk serves Burlington and the rest of our service area, which runs from Hamilton to Ajax and north to Barrie. We remove furniture, appliances, renovation debris and household clutter, and we offer same-day service. Text photos to (905) 782-6332 for free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Burlington neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Downtown Burlington</strong>, with condo towers, shops and the waterfront</li><li><strong>Aldershot</strong>, in east Burlington near the Hamilton border, with a mix of older and newer housing</li><li><strong>Roseland</strong>, a mature south-end neighbourhood with large lots</li><li><strong>Tyandaga</strong>, an established area on the Escarpment with mature homes</li><li><strong>Millcroft</strong>, a planned community built around a golf course</li><li><strong>The Orchard and Alton Village</strong>, newer family neighbourhoods in north Burlington</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Condos downtown, older south-end homes and new north-end builds</h3>
          <p className="my-4"><strong>Downtown condos.</strong> Condo move-outs and renovations come with building rules: booked elevators, limited loading areas and fixed time windows. Book your building's service elevator first, then tell us the window when you ask for a quote.</p>
          <p className="my-4"><strong>Mature neighbourhoods like Roseland and Tyandaga.</strong> Many of these homes are decades old. When owners downsize or a family home is sold, the job can be a whole-house cleanout. Our <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> cover furniture, appliances, clothing and the contents of garages and basements, and we leave the property broom-clean.</p>
          <p className="my-4"><strong>Newer neighbourhoods such as The Orchard and Alton Village.</strong> Newer homes tend to have garages and basements that collect stored items, and renovations leave behind debris. Our <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> and <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link> take care of both.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Burlington follows Halton Region's bulk rules</h3>
          <p className="my-4">Halton Region collects curbside waste in Burlington, so the same bulk rules apply here as in Oakville and Milton, but with a few points that matter for Burlington homes:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Bulk waste is collected <strong>once every other week with your garbage, up to 3 items</strong>. Accepted items include couches, chairs, tables, carpet, and mattresses and box springs, <strong>which must be wrapped in plastic</strong>. (<a href="https://www.halton.ca/for-residents/recycling-waste/curbside-collection-and-waste-sorting-guide" className="underline" target="_blank" rel="noopener noreferrer">Halton Region: Curbside Collection and Waste Sorting Guide</a>)</li><li><strong>Metal and appliances are collected by appointment only</strong>, booked online or by calling 311, and Halton says <strong>collection may take 2–3 weeks</strong> from the date of the request. (<a href="https://www.halton.ca/for-residents/recycling-waste/curbside-collection-and-waste-sorting-guide" className="underline" target="_blank" rel="noopener noreferrer">Halton Region: Curbside Collection and Waste Sorting Guide</a>)</li><li><strong>Building and demolition debris, electronics, tires, hazardous waste and propane tanks</strong> are on Halton's list of materials not accepted as bulk waste. (<a href="https://www.halton.ca/for-residents/recycling-waste/curbside-collection-and-waste-sorting-guide" className="underline" target="_blank" rel="noopener noreferrer">Halton Region: Curbside Collection and Waste Sorting Guide</a>)</li></ul>
          <p className="my-4">Condo residents often have no curb to put items on, and a 2–3 week wait for an appliance pickup can be too long when a new fridge is arriving. We pick up from inside the unit or home and load the truck ourselves.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Burlington</h3>
          <p className="my-4">For single items, we offer <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>. For bigger jobs, we handle <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> and <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>. Backyard projects are covered by <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link>, where we take apart old sheds, decks, fences and pergolas.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">Prices are based on volume, meaning how much room your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use the <Link href="/contact" className="font-semibold underline">contact form</Link>. We're available 8am–10pm, 7 days a week, and DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Burlington is between <Link href="/service-areas/hamilton" className="font-semibold underline">Hamilton</Link> to the west and <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> to the east, with <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link> to the north. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Ready to clear out in Burlington?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Emergency appointments have an extra fee, disclosed after an in-person inspection.</p>
          <p className="my-4">Hazardous waste is handled with licensed disposal partners.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
