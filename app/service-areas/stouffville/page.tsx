import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Stouffville | Estate Cleanouts | DuraJunk" },
  description:
    "Stouffville junk removal for downtown homes, newer subdivisions and rural properties. Furniture, appliances and cleanouts. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/stouffville' },
}

const faqs = [
  {
    "q": "Do I need an appointment for large-item pickup in Stouffville?",
    "a": "Yes. Since December 29, 2025, Stouffville's large and bulk item collection is by appointment only, booked with GFL at 1-866-421-5625. Items placed at the curb without an appointment will not be collected."
  },
  {
    "q": "When is the booking deadline for large items in Stouffville?",
    "a": "Requests must be made no later than noon on the Monday of collection week."
  },
  {
    "q": "How many large items will Stouffville collect?",
    "a": "The Town collects up to five large items per pickup."
  },
  {
    "q": "Does Stouffville pick up construction and demolition waste?",
    "a": "No. The Town says it does not pick up construction and demolition waste, and asks residents to drop it off at a waste and recycling depot."
  },
  {
    "q": "Do you offer same-day junk removal in Stouffville?",
    "a": "Yes. We offer same-day service. Call or text us in the morning to check same-day availability for your Stouffville address."
  }
]

export default function StouffvillePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/stouffville#service',
        name: "Junk Removal in Stouffville",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/stouffville',
        description: "Stouffville junk removal for downtown homes, newer subdivisions and rural properties. Furniture, appliances and cleanouts. Call or text for a free quote.",
        area: { '@type': 'City', name: "Stouffville" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Stouffville", url: 'https://durajunk.ca/service-areas/stouffville' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">stouffville</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Stouffville</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Stouffville, in the Town of Whitchurch-Stouffville, sits northeast of Markham, with a small historic downtown along Main Street and rural communities such as Ballantrae and Musselman's Lake to the north. DuraJunk serves Stouffville within our service area, which runs from Hamilton to Ajax and north to Barrie. We remove furniture, appliances, renovation debris and household clutter, and we offer same-day service. Send photos by text to (905) 782-6332 and we'll reply with a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Stouffville communities</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Downtown Stouffville</strong>, the walkable core around Main Street and the Stouffville GO station</li><li><strong>Newer subdivisions</strong> around the edges of the urban area</li><li><strong>Ballantrae</strong>, a semi-rural area with larger lots</li><li><strong>Musselman's Lake</strong>, a small lakeside community</li><li><strong>Gormley and Bethesda</strong>, rural and estate-property areas to the west</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Downtown homes, new builds and rural properties</h3>
          <p className="my-4"><strong>Downtown and established streets.</strong> Older homes near Main Street can have narrow staircases and basements full of stored items. Getting a heavy couch out takes planning, and our two-person crew does the lifting.</p>
          <p className="my-4"><strong>Newer subdivisions.</strong> New homes bring move-in packaging and furniture that didn't fit the new layout. Garage cleanouts are common in these areas, and our <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> handle them.</p>
          <p className="my-4"><strong>Rural and estate properties.</strong> Properties around Ballantrae, Gormley and Bethesda often have outbuildings, sheds and larger amounts of stored items. We take apart old sheds, pergolas and decks and haul the lumber away. For whole-property jobs, our <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> work through the house and outbuildings.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Stouffville's appointment-only large-item pickup</h3>
          <p className="my-4">Stouffville changed its large-item rules at the end of 2025:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Appointment only.</strong> The Town says that starting December 29, 2025, large and bulk items are collected <strong>by appointment only</strong>, booked with GFL at 1-866-421-5625. Items placed at the curb without an appointment won't be collected. (<a href="https://www.townofws.ca/live/garbage-recycling-and-composting/large-and-bulk-items/" className="underline" target="_blank" rel="noopener noreferrer">Town of Stouffville: Large and Bulk Items</a>)</li><li><strong>Booking deadline.</strong> Requests must be made <strong>no later than noon on the Monday of collection week</strong>. (<a href="https://www.townofws.ca/live/garbage-recycling-and-composting/large-and-bulk-items/" className="underline" target="_blank" rel="noopener noreferrer">Town of Stouffville: Large and Bulk Items</a>)</li><li><strong>Five items per pickup.</strong> The Town collects up to five large items per pickup. (<a href="https://www.townofws.ca/live/garbage-recycling-and-composting/large-and-bulk-items/" className="underline" target="_blank" rel="noopener noreferrer">Town of Stouffville: Large and Bulk Items</a>)</li><li><strong>Appliances and metal items</strong> also need a scheduled pickup. The Town lists large kitchen appliances, furnaces, hot water heaters and storage sheds among the items that need one. (<a href="https://www.townofws.ca/live/garbage-recycling-and-composting/large-and-bulk-items/appliance-pickup/" className="underline" target="_blank" rel="noopener noreferrer">Town of Stouffville: Appliance Pickup</a>)</li><li><strong>Construction and demolition waste isn't picked up.</strong> The Town asks residents to take it to a waste and recycling depot. (<a href="https://www.townofws.ca/live/garbage-recycling-and-composting/large-and-bulk-items/" className="underline" target="_blank" rel="noopener noreferrer">Town of Stouffville: Large and Bulk Items</a>)</li></ul>
          <p className="my-4">Missing the Monday noon deadline means waiting for another collection week. If you need items gone sooner, have more than five, or have renovation debris, we can pick up from inside your home or property.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Stouffville</h3>
          <p className="my-4">For individual items, we offer <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>. Larger jobs are covered by <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link> and <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>. We also offer <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">Pricing is based on volume, meaning how much room your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or fill out the <Link href="/contact" className="font-semibold underline">online quote form</Link>. Our hours are 8am–10pm, 7 days a week. DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Stouffville is north of <Link href="/service-areas/markham" className="font-semibold underline">Markham</Link> and east of <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill</Link>, with <Link href="/service-areas/aurora" className="font-semibold underline">Aurora</Link> to the northwest. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Clearing out in Stouffville?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Emergency appointments have an extra fee, disclosed after an in-person inspection.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
