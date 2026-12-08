import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Hamilton | Lower City & Mountain | DuraJunk" },
  description:
    "Hamilton junk removal from downtown to Stoney Creek, Dundas and Ancaster. Same-day service available. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/hamilton' },
}

const faqs = [
  {
    "q": "Does the City of Hamilton pick up appliances?",
    "a": "No. The City of Hamilton does not pick up appliances or scrap metal. Residential loads can be dropped off free at a Community Recycling Centre. DuraJunk can pick up appliances from inside your home instead."
  },
  {
    "q": "How many bulk items will the City of Hamilton collect?",
    "a": "A maximum of four items per booking, each no more than 90 kg (200 lb) and 1.2 m (4 ft). Online bulk pickup requests are collected on your collection day in two weeks."
  },
  {
    "q": "Can townhomes book Hamilton's online bulk pickup?",
    "a": "No. The City says the program is limited to single-family homes with 5 units or fewer, and townhomes are not eligible to use the online bulk pickup service."
  },
  {
    "q": "What areas do you serve?",
    "a": "We serve up to 100 km from Toronto, with same-day service available anywhere in that area. Hamilton is within that area."
  },
  {
    "q": "Do you offer same-day junk removal in Hamilton?",
    "a": "Yes. We offer same-day service. Call or text us early in the day to ask about same-day availability for your address."
  }
]

export default function HamiltonPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/hamilton#service',
        name: "Junk Removal in Hamilton",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/hamilton',
        description: "Hamilton junk removal from downtown to Stoney Creek, Dundas and Ancaster. Same-day service available. Call or text for a free quote.",
        area: { '@type': 'City', name: "Hamilton" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Hamilton", url: 'https://durajunk.ca/service-areas/hamilton' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">hamilton</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Hamilton</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">Hamilton stretches from the harbour and the lower city up the Escarpment to the Mountain, and out to Dundas, Ancaster, Stoney Creek and Waterdown. DuraJunk serves Hamilton as the western end of our service area, which runs from Hamilton to Ajax and north to Barrie. We haul away furniture, appliances, renovation debris and household clutter. We offer same-day service. Text photos to (905) 782-6332 for a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Hamilton neighbourhoods and communities</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Downtown and Central Hamilton</strong>, with older brick homes, apartment buildings and converted lofts</li><li><strong>Durand and Kirkendall</strong>, established lower-city neighbourhoods known for older houses, many with narrow stairs and small yards</li><li><strong>Westdale</strong>, near McMaster University, with older family homes and student rentals</li><li><strong>The Mountain</strong>, large residential areas on top of the Escarpment</li><li><strong>Stoney Creek</strong>, east Hamilton along the lake and up the Mountain</li><li><strong>Dundas and Ancaster</strong>, west-end communities with older village cores and newer subdivisions</li><li><strong>Waterdown and Binbrook</strong>, growing communities in the north and south of the city</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Older homes, student rentals and newer subdivisions</h3>
          <p className="my-4"><strong>Older lower-city houses.</strong> Homes in Durand, Kirkendall and the downtown area often have basements and tight staircases, so getting a heavy sofa or fridge out takes planning. Our two-person crew handles the lifting. Renovation leftovers such as plaster, old flooring and cabinets also need a way off the property, because the City doesn't collect construction materials like bricks, concrete and drywall at the curb.</p>
          <p className="my-4"><strong>Student rentals near Westdale.</strong> At the end of a lease, landlords and tenants can be left with mattresses, futons and small appliances. <Link href="/services/mattress-removal" className="font-semibold underline">Mattress removal</Link> and <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link> cover these turnovers.</p>
          <p className="my-4"><strong>Newer communities on the Mountain, in Waterdown and Binbrook.</strong> Newer houses come with garages and finished basements that fill up over time. Our <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> clear these spaces in one visit.</p>
          <p className="my-4"><strong>Estates and downsizing.</strong> For families clearing a loved one's home in Dundas, Ancaster or Stoney Creek, we offer <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> and leave the property broom-clean.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Hamilton's bulk pickup rules</h3>
          <p className="my-4">Hamilton's bulk pickup program has to be booked, and it comes with several limits:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>You have to book it.</strong> Bulk pickup is requested online or by calling 905-546-2489. Online requests are collected on your collection day <strong>in two weeks</strong>. (<a href="https://www.hamilton.ca/home-neighbourhood/garbage-recycling/garbage-bulk-items/bulk-items-and-furniture" className="underline" target="_blank" rel="noopener noreferrer">City of Hamilton: Bulk Items and Furniture</a>)</li><li><strong>Four items per booking</strong>, each no heavier than <strong>90 kg (200 lb)</strong> and no longer than <strong>1.2 m (4 ft)</strong>. (<a href="https://www.hamilton.ca/home-neighbourhood/garbage-recycling/garbage-bulk-items/bulk-items-and-furniture" className="underline" target="_blank" rel="noopener noreferrer">City of Hamilton: Bulk Items and Furniture</a>)</li><li><strong>Eligibility.</strong> The program is limited to single-family homes with 5 units or fewer, and <strong>townhomes can't use the online bulk pickup service</strong>. (<a href="https://www.hamilton.ca/home-neighbourhood/garbage-recycling/garbage-bulk-items/bulk-items-and-furniture" className="underline" target="_blank" rel="noopener noreferrer">City of Hamilton: Bulk Items and Furniture</a>)</li><li><strong>Mattresses and box springs must be wrapped and sealed in plastic</strong>, with no exceptions. Hot tubs must be cut into pieces under 4 ft x 2 ft. (<a href="https://www.hamilton.ca/home-neighbourhood/garbage-recycling/garbage-bulk-items/bulk-items-and-furniture" className="underline" target="_blank" rel="noopener noreferrer">City of Hamilton: Bulk Items and Furniture</a>)</li><li><strong>Appliances and scrap metal aren't picked up by the City at all.</strong> Residents can drop them off free at a Community Recycling Centre. (<a href="https://www.hamilton.ca/home-neighbourhood/garbage-recycling/waste-recycling-facilities/appliances-and-scrap-metal" className="underline" target="_blank" rel="noopener noreferrer">City of Hamilton: Appliances and Scrap Metal</a>)</li><li><strong>Construction materials</strong> such as bricks, concrete and drywall aren't picked up by the City. (<a href="https://www.hamilton.ca/home-neighbourhood/garbage-recycling/garbage-bulk-items/garbage" className="underline" target="_blank" rel="noopener noreferrer">City of Hamilton: Garbage</a>)</li></ul>
          <p className="my-4">If you live in a townhome, need a fridge gone without a trip to a recycling centre, or have more than four items, we can carry everything out from inside your home and load it in one visit.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Hamilton</h3>
          <p className="my-4">Hamilton homes generate a wide range of jobs. Along with the <Link href="/services/furniture-removal" className="font-semibold underline">furniture</Link>, <Link href="/services/mattress-removal" className="font-semibold underline">mattress</Link> and <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement</Link> services above, we offer <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> for fridges, freezers, stoves, washers and dryers, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link> for renovation leftovers, <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas. We also remove carpet and clear storage units.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing, service area and booking</h3>
          <p className="my-4">Our pricing is based on volume, meaning how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4"><strong>Service area:</strong> We serve up to 100 km from Toronto, with same-day service available anywhere in that area. Hamilton is within that area, and same-day service is available here.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use the <Link href="/contact" className="font-semibold underline">online quote form</Link>. We answer 8am–10pm, 7 days a week. DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Hamilton is west of <Link href="/service-areas/burlington" className="font-semibold underline">Burlington</Link>, with <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link> further along the QEW and Highway 403. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Need junk gone in Hamilton?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Emergency appointments have an extra fee, disclosed after an in-person inspection.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
