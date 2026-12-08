import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Richmond Hill | Same-Day Pickup | DuraJunk" },
  description:
    "Richmond Hill junk removal for furniture, appliances, garage and estate cleanouts. Text photos to (905) 782-6332 for a free quote.",
  alternates: { canonical: '/service-areas/richmond-hill' },
}

const faqs = [
  {
    "q": "How many large items can I put out in Richmond Hill?",
    "a": "Richmond Hill has a limit of three items each garbage day, and a sofa, chair, mattress or other large item counts as one item. Garbage and large items are collected every other week."
  },
  {
    "q": "Are appliance pickups free in Richmond Hill?",
    "a": "Yes. Richmond Hill collects large appliances and metal items free of charge, monthly, by appointment only."
  },
  {
    "q": "What happens if my furniture is left at the curb after collection day?",
    "a": "Richmond Hill requires bins and uncollected material to be removed from the curb by 9 p.m. on collection day, and waste left at the curb after collection day is subject to fines."
  },
  {
    "q": "Do you handle large estate cleanouts in Richmond Hill?",
    "a": "Yes. We handle estate and hoarder cleanouts, including furniture, appliances, clothing, kitchen contents and garage and basement contents. Large homes can sometimes be split over two visits."
  },
  {
    "q": "How do I book junk removal in Richmond Hill?",
    "a": "Text photos to (905) 782-6332, email info@durajunk.ca or use the quote form. We'll respond with a price and available times."
  }
]

export default function RichmondHillPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/richmond-hill#service',
        name: "Junk Removal in Richmond Hill",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/richmond-hill',
        description: "Richmond Hill junk removal for furniture, appliances, garage and estate cleanouts. Text photos to (905) 782-6332 for a free quote.",
        area: { '@type': 'City', name: "Richmond Hill" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Richmond Hill", url: 'https://durajunk.ca/service-areas/richmond-hill' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">richmond hill</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Richmond Hill</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">From the large homes of Bayview Hill to the condos along Yonge in Langstaff, DuraJunk helps Richmond Hill residents clear out furniture, appliances, mattresses, garages, basements and renovation debris. Our two-person crew does the lifting, loading and hauling. Text photos to (905) 782-6332 and we'll reply with free quote, with same-day and next-day junk removal available across the GTA.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Richmond Hill neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Oak Ridges</strong>, the northern area around Lake Wilcox and the Oak Ridges Moraine</li><li><strong>Jefferson</strong>, a newer northern community near Jefferson Forest</li><li><strong>Bayview Hill</strong>, east of Bayview, known for large executive homes</li><li><strong>Mill Pond</strong>, the historic village core around Mill Pond Park</li><li><strong>Crosby</strong>, the downtown Yonge Street core</li><li><strong>North Richvale</strong>, an established area west of Yonge</li><li><strong>Rouge Woods</strong>, a family community in the east near Richmond Green</li><li><strong>Langstaff</strong>, at the south end near Highway 7 and Langstaff GO, with newer condo development</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Large homes, executive properties and condos</h3>
          <p className="my-4"><strong>Large detached and executive homes.</strong> In areas like Bayview Hill and Oak Ridges, homes tend to be bigger, with multiple floors, large basements and attached garages. Bigger homes often mean bigger cleanouts when owners renovate, downsize or sell. Clearing a whole house can take a full day or more, and some large estate jobs are split over two visits.</p>
          <p className="my-4"><strong>Older established areas.</strong> Neighbourhoods like Mill Pond and North Richvale have homes that have been updated over the years. Renovation projects leave behind drywall, lumber and old fixtures that need to go somewhere other than the curb.</p>
          <p className="my-4"><strong>Condos along Yonge and in Langstaff.</strong> For apartment and condo buildings, Richmond Hill's appliance pickup has to be booked by a building representative such as a property manager or superintendent. If you live in a condo, ask your building how it handles bulky items before pickup day.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Richmond Hill's rules for furniture, large items and appliances</h3>
          <p className="my-4">The City of Richmond Hill runs curbside collection for houses:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Garbage and large items</strong> are collected <strong>every other week</strong>. Sofas, chairs, mattresses and toilets <strong>each count as one item toward the three-item garbage limit</strong>. Large items must not exceed 68 kg (150 lb) or 1.8 m (6 ft) in length; anything over those limits has to go to a waste depot. Items go out by 7 a.m., no earlier than 6 p.m. the night before. (<a href="https://www.richmondhill.ca/home-property/garbage-and-recycling/garbage-and-recycling-at-your-home/" className="underline" target="_blank" rel="noopener noreferrer">City of Richmond Hill: Garbage and Recycling at Your Home</a>)</li><li><strong>Large appliances and metal items</strong> are collected <strong>free of charge, monthly, by appointment only</strong>, for residential properties that receive municipal waste collection. Remove appliance doors before setting them out. (<a href="https://www.richmondhill.ca/home-property/garbage-and-recycling/garbage-and-recycling-at-your-home/large-appliance-and-metal-items-collection/" className="underline" target="_blank" rel="noopener noreferrer">City of Richmond Hill: Large Appliance and Metal Items Collection</a>)</li><li><strong>Leftover waste at the curb</strong> must be removed by 9 p.m. on collection day, and waste left at the curb after collection day is subject to fines. (<a href="https://www.richmondhill.ca/home-property/garbage-and-recycling/garbage-and-recycling-at-your-home/" className="underline" target="_blank" rel="noopener noreferrer">City of Richmond Hill: Garbage and Recycling at Your Home</a>)</li><li><strong>Waste depots</strong>, run by York Region, accept items not collected at the curb and building materials, for example at the Elgin Mills Community Environmental Centre. (<a href="https://www.richmondhill.ca/home-property/garbage-and-recycling/waste-depots/" className="underline" target="_blank" rel="noopener noreferrer">City of Richmond Hill: Waste Depots</a>)</li></ul>
          <p className="my-4">With a three-item limit every other week, a whole-house clear-out can take several collection cycles if you rely on the curb. We can clear the whole load in one visit, straight from inside your home.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Richmond Hill</h3>
          <p className="my-4">From a single mattress in a Langstaff condo to a full cleanout of a large Bayview Hill home, our services include <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link>, <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>, <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas. We also remove carpet and clear out storage units.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and how to book</h3>
          <p className="my-4">Junk removal is priced by volume, meaning how much space your items take up in the truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">Send photos by text to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or fill out the <Link href="/contact" className="font-semibold underline">quote form</Link>. We'll come back to you with a price and pickup times that work. Our team is available from 8am until 10pm, 7 days a week, and DuraJunk is $2M insured. We donate and recycle salvageable items.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Richmond Hill sits between <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link> to the west and <Link href="/service-areas/markham" className="font-semibold underline">Markham</Link> to the east, with <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link> to the south, <Link href="/service-areas/aurora" className="font-semibold underline">Aurora</Link> to the north and <Link href="/service-areas/stouffville" className="font-semibold underline">Stouffville</Link> to the northeast. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Clearing out in Richmond Hill?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Emergency appointments have an extra fee, disclosed after an in-person inspection.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
