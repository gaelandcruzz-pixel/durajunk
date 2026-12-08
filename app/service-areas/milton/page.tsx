import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Milton | New Builds & Move-Ins | DuraJunk" },
  description:
    "Junk removal in Milton for new subdivisions, move-ins, garages and renovations. Call or text (905) 782-6332 for a free quote.",
  alternates: { canonical: '/service-areas/milton' },
}

const faqs = [
  {
    "q": "How many bulk items can I put out in Milton?",
    "a": "Halton Region collects bulk waste once every other week with your garbage, up to 3 items. Additional items will not be collected."
  },
  {
    "q": "How do I get rid of an old fridge in Milton?",
    "a": "Halton's metal and appliance collection is by appointment only and may take 2–3 weeks from the date of the request. We can pick up appliances from inside your home instead."
  },
  {
    "q": "What areas do you serve?",
    "a": "We serve up to 100 km from Toronto, with same-day service available anywhere in that area. Milton, including rural west Milton and Campbellville, is within that area."
  },
  {
    "q": "Can you remove moving boxes and packaging after a new-build move-in?",
    "a": "Yes. We remove flattened cardboard, packing materials and old furniture left over from a move. Recyclable cardboard is recycled where possible."
  },
  {
    "q": "How do I get a quote for junk removal in Milton?",
    "a": "Text photos to (905) 782-6332, email info@durajunk.ca or fill out the quote form. We'll send back a quote along with the pickup times available. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  }
]

export default function MiltonPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/milton#service',
        name: "Junk Removal in Milton, ON",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/milton',
        description: "Junk removal in Milton for new subdivisions, move-ins, garages and renovations. Call or text (905) 782-6332 for a free quote.",
        area: { '@type': 'City', name: "Milton" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Milton, ON", url: 'https://durajunk.ca/service-areas/milton' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">milton</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Milton, ON</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">Milton has grown quickly, with new subdivisions spreading south and east of the historic downtown, and DuraJunk serves Milton and the surrounding Halton Region. We remove furniture, appliances, garage junk, renovation debris and the leftover packaging that comes with moving into a new build. Same-day junk removal is available. Text photos to (905) 782-6332 for a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Milton neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Old Milton</strong>, the historic downtown with older homes</li><li><strong>Willmott, Scott and Harrison</strong>, established neighbourhoods in the Sherwood Survey area</li><li><strong>Coates and Beaty</strong>, established neighbourhoods in the Bristol Survey area</li><li><strong>The Boyne Survey</strong>, Milton's newest subdivisions, including areas such as Ford, Cobban, Walker and Bowes</li><li><strong>Campbellville</strong>, a small rural village in west Milton</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">New builds, move-ins and renovations</h3>
          <p className="my-4"><strong>Moving into a new home in the Boyne Survey.</strong> New-build move-ins create a surprising amount of waste: flattened cardboard from appliances and furniture, packing paper, old furniture that didn't fit the new layout, and items left behind in the previous home. If your old place needs clearing before the keys go back, we can help with that too.</p>
          <p className="my-4"><strong>Established neighbourhoods like Willmott, Coates and Beaty.</strong> As these homes age, garages fill up, basements get finished and first renovations happen. Garage cleanouts and renovation debris removal are common jobs for us.</p>
          <p className="my-4"><strong>Older homes in Old Milton.</strong> Older houses can have basements full of stored belongings, and they sometimes need estate cleanouts when long-time owners move or pass away.</p>
          <p className="my-4"><strong>Rural properties around Campbellville.</strong> Rural homes and properties can have outbuildings, old sheds and larger amounts of stored items. We take apart old sheds, pergolas and decks and haul the lumber away.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Halton Region's bulk and appliance rules in Milton</h3>
          <p className="my-4">In Milton, Halton Region handles curbside waste, and its bulk rules matter most when you're clearing out after a move or a renovation.</p>
          <p className="my-4">Halton picks up bulk waste every other week on your garbage day, and caps it at three items per collection. Couches, chairs, tables, carpet and mattresses all count as bulk, but mattresses and box springs have to be wrapped in plastic first, and items shouldn't go out before 5 p.m. the evening before collection. Large appliances follow a different process: they're collected only by appointment, booked online or through 311, and Halton says collection may take 2–3 weeks from the date you request it. Building and demolition debris, electronics, hazardous waste, tires and soil aren't accepted as bulk at all. (<a href="https://www.halton.ca/for-residents/recycling-waste/curbside-collection-and-waste-sorting-guide" className="underline" target="_blank" rel="noopener noreferrer">Halton Region: Curbside Collection and Waste Sorting Guide</a>)</p>
          <p className="my-4">A new-build move-in or a renovation can easily produce more than three bulky items, plus debris the Region doesn't take at the curb. We pick up the whole load from inside your home or garage in one visit.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Milton</h3>
          <p className="my-4">For Milton homeowners moving into or out of a new build, <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link> cover the big pieces that no longer fit. <Link href="/services/appliance-removal" className="font-semibold underline">Appliance removal</Link> takes care of fridges, stoves, washers and dryers, and cardboard from a move can go with the load. We also do <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas, along with carpet removal and storage unit cleanouts.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">Junk removal is priced by volume, meaning how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. Our phones are answered 8am–10pm, 7 days a week. Same-day service is available in Milton, and we're $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Milton is north of <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and west of <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, with <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link> to the northeast and <Link href="/service-areas/burlington" className="font-semibold underline">Burlington</Link> to the southeast. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Moving or clearing out in Milton?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Hazardous waste is handled with licensed disposal partners.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
