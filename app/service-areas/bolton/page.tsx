import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Bolton, Caledon | Cleanouts | DuraJunk" },
  description:
    "Bolton junk removal for historic downtown homes and family neighbourhoods in Caledon. Furniture, appliances and cleanouts. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/bolton' },
}

const faqs = [
  {
    "q": "Does Peel Region collect bulky items in Bolton?",
    "a": "Yes. Peel Region collects acceptable bulky items, such as furniture and mattresses, from the curb for free on your regular garbage collection day, if they're out by 7 a.m."
  },
  {
    "q": "How do I get rid of a large appliance in Bolton?",
    "a": "Peel Region no longer collects large appliances from the curb. They can be taken to a Community Recycling Centre, and the Bolton CRC is at 109 Industrial Road. DuraJunk can pick up appliances from inside your home instead."
  },
  {
    "q": "Can renovation debris go out with garbage in Bolton?",
    "a": "No. Peel Region says renovation, construction or demolition materials are not collected from the curb. They can be dropped off at a CRC, and fees apply to non-metal items."
  },
  {
    "q": "Do you offer same-day junk removal in Bolton?",
    "a": "Yes. We offer same-day service. Call or text us early in the day to ask about same-day availability in Bolton."
  },
  {
    "q": "How much does junk removal cost in Bolton?",
    "a": "We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  }
]

export default function BoltonPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/bolton#service',
        name: "Junk Removal in Bolton, Caledon",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/bolton',
        description: "Bolton junk removal for historic downtown homes and family neighbourhoods in Caledon. Furniture, appliances and cleanouts. Call or text for a free quote.",
        area: { '@type': 'City', name: "Bolton, Caledon" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Bolton, Caledon", url: 'https://durajunk.ca/service-areas/bolton' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">bolton</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Bolton, Caledon</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Bolton is a community in the Town of Caledon, in northeast Peel Region, with a historic downtown along the Humber River and family neighbourhoods on the hills around it. DuraJunk serves Bolton within our service area, which runs from Hamilton to Ajax and north to Barrie. We remove furniture, appliances, renovation debris and household clutter, and we offer same-day service. Text photos to (905) 782-6332 and we'll send you a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Bolton neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Downtown Bolton</strong>, the historic core around Queen and King Streets, with older homes, shops and Bolton Mill Park</li><li><strong>North Hill</strong>, a quieter residential hillside north of downtown</li><li><strong>South Hill</strong>, a family-oriented residential area east of downtown</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Older downtown homes and hillside neighbourhoods</h3>
          <p className="my-4"><strong>Historic downtown.</strong> Older homes in downtown Bolton can have steep basement stairs and small yards. When these houses are renovated, the leftover drywall, lumber and fixtures need a way off the property, because Peel Region doesn't collect renovation materials at the curb (see below).</p>
          <p className="my-4"><strong>North Hill and South Hill.</strong> Family homes in these neighbourhoods often have garages and basements that fill with bikes, tools, old furniture and boxes over time. Our <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> clear them in one visit.</p>
          <p className="my-4"><strong>Moving and downsizing.</strong> Families moving into or out of Bolton often need old furniture and appliances taken away before the move. Our <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link> and <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> cover those single items, and <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> handle whole-house jobs.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Peel Region's bulky-item rules in Bolton</h3>
          <p className="my-4">Peel Region handles curbside waste collection in Caledon, including Bolton:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Bulky items</strong> such as furniture and mattresses are collected from the curb <strong>for free on your regular garbage collection day</strong>, if they're out by 7 a.m. (<a href="https://peelregion.ca/waste/garbage/bulky" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Bulky items</a>)</li><li><strong>Large appliances aren't collected at the curb.</strong> Peel says it no longer collects large appliances such as refrigerators, dishwashers and dryers from the curb, and they must be taken to a Community Recycling Centre. The Bolton CRC is at 109 Industrial Road, and large metal appliances are accepted free of charge. (<a href="https://peelregion.ca/waste/sorter/crc" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Waste Sorter, CRC</a>, <a href="https://peelregion.ca/waste/crc/locations-drop-off-hours/bolton-crc" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Bolton CRC</a>)</li><li><strong>Renovation, construction or demolition materials</strong> aren't collected from the curb either. They can be dropped off at a CRC, and drop-off fees apply to non-metal items. (<a href="https://peelregion.ca/waste/sorter/crc/construction-debris" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Construction debris</a>)</li></ul>
          <p className="my-4">So in Bolton, a couch can go out on garbage day, but a fridge or a load of renovation debris means loading it into a vehicle and driving to the CRC. We come to your home and pick up appliances and debris from wherever they are.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Bolton</h3>
          <p className="my-4">For Bolton homes we offer <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>, along with <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> and <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>. Backyard projects are covered by <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">Junk removal is priced by how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">Ready to book? Call or text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or send a request through the <Link href="/contact" className="font-semibold underline">contact form</Link>. Our phones are answered 8am–10pm, 7 days a week, and DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Bolton is north of <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link> and northwest of <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Clearing out in Bolton?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
