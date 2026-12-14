import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, PhoneLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { PHONE_DISPLAY } from '../../lib/site'

const DESCRIPTION =
  'Richmond Hill junk removal from Bayview Hill to Oak Ridges and Langstaff condos. Furniture, appliances, cleanouts. Same-day service. Free quote.'

export const metadata: Metadata = {
  title: { absolute: 'Junk Removal Richmond Hill | Same-Day Pickup | DuraJunk' },
  description: DESCRIPTION,
  alternates: { canonical: '/service-areas/richmond-hill' },
}

const faqs = [
  {
    q: 'How many large items can I put out in Richmond Hill?',
    a: 'Three items each garbage day. A sofa, chair, mattress or other large item counts as one. Garbage and large items are collected every other week.',
  },
  {
    q: 'Are appliance pickups free in Richmond Hill?',
    a: 'Yes. The City collects large appliances and metal items free of charge, monthly, by appointment only.',
  },
  {
    q: 'What happens if my furniture is left at the curb after collection day?',
    a: 'Bins and uncollected material have to be off the curb by 9 p.m. on collection day. Waste left after that is subject to fines.',
  },
  {
    q: 'Do you handle large estate cleanouts in Richmond Hill?',
    a: "Yes, including furniture, appliances, clothing, kitchen contents, and garage and basement contents. Large homes can sometimes be split over two visits. Family members are welcome to be there but don't need to be.",
  },
  {
    q: 'Do you offer same-day junk removal in Richmond Hill?',
    a: `Yes. Call or text ${PHONE_DISPLAY} in the morning to check same-day availability for your address.`,
  },
  {
    q: 'Can you take away a hot tub, concrete or old appliances from my property?',
    a: 'Yes. We take hot tubs, appliances, concrete, brick and soil. Send photos for a free quote.',
  },
]

export default function RichmondHillPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/richmond-hill#service',
        name: 'Junk Removal in Richmond Hill',
        serviceType: 'Junk Removal',
        url: 'https://durajunk.ca/service-areas/richmond-hill',
        description: DESCRIPTION,
        area: { '@type': 'City', name: 'Richmond Hill' },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Service Areas', url: 'https://durajunk.ca/service-areas' },
        { name: 'Junk Removal in Richmond Hill', url: 'https://durajunk.ca/service-areas/richmond-hill' },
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
        <p className="my-4">From the large homes of Bayview Hill to the condos along Yonge Street in Langstaff, DuraJunk helps Richmond Hill residents clear out furniture, appliances, mattresses, garages, basements and renovation debris. We do the lifting, loading and hauling. Text photos to <PhoneLink className="font-bold underline underline-offset-2" /> for a free quote. Same-day service is available anywhere within 100 km of Toronto, and Richmond Hill is well inside that area.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Richmond Hill neighbourhoods we serve</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Oak Ridges:</strong> the northern area around Lake Wilcox and the Oak Ridges Moraine</li>
          <li><strong>Jefferson:</strong> a newer northern community near Jefferson Forest</li>
          <li><strong>Bayview Hill:</strong> large executive homes east of Bayview Avenue</li>
          <li><strong>Mill Pond:</strong> the historic village core around Mill Pond Park</li>
          <li><strong>Crosby:</strong> the Yonge Street downtown core, near Hillcrest Mall and the Richmond Hill GO station</li>
          <li><strong>North Richvale:</strong> an established area west of Yonge</li>
          <li><strong>Rouge Woods:</strong> a family community in the east near Richmond Green</li>
          <li><strong>Langstaff:</strong> the south end near Highway 7 and Langstaff GO, with newer condo towers</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Large homes, older streets and Yonge Street condos</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Large detached and executive homes.</strong> In Bayview Hill and Oak Ridges, bigger homes mean bigger cleanouts when owners renovate, downsize or sell. Clearing a whole house can take a full day, and some large jobs are split over two visits.</li>
          <li><strong>Older established areas.</strong> Mill Pond and North Richvale homes have been renovated over the years, and the drywall, lumber and old fixtures need somewhere to go other than the curb. See <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>.</li>
          <li><strong>Condos along Yonge Street and in Langstaff.</strong> Ask your building how bulky items are handled before pickup day. The City&apos;s appliance pickup has to be booked by a building representative. For our pickup, reserve the service elevator and tell us the window. We are $2M insured and can provide a certificate of insurance if your property manager asks.</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Richmond Hill&apos;s rules for large items and appliances</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Large items:</strong> garbage and large items are collected every other week. You can put out three items each garbage day, and a sofa, chair or mattress counts as one. Large items can&apos;t be over 68 kg (150 lb) or 1.8 m (6 ft). Items go out by 7 a.m., and no earlier than 6 p.m. the night before.</li>
          <li><strong>Appliances:</strong> the City collects large appliances and metal items free of charge, monthly, by appointment only. Remove the doors before setting them out.</li>
          <li><strong>Curb clean-up:</strong> leftover waste has to be off the curb by 9 p.m. on collection day. Waste left after collection day is subject to fines.</li>
          <li><strong>Depots:</strong> York Region waste depots, including the Elgin Mills Community Environmental Centre, take items the curb doesn&apos;t, including building materials.</li>
        </ul>
        <p className="my-4">Sources: City of Richmond Hill, <a href="https://www.richmondhill.ca/home-property/garbage-and-recycling/garbage-and-recycling-at-your-home/" className="underline" target="_blank" rel="noopener noreferrer">Garbage and Recycling at Your Home</a>; <a href="https://www.richmondhill.ca/home-property/garbage-and-recycling/garbage-and-recycling-at-your-home/large-appliance-and-metal-items-collection/" className="underline" target="_blank" rel="noopener noreferrer">Large Appliance and Metal Items Collection</a>; <a href="https://www.richmondhill.ca/home-property/garbage-and-recycling/waste-depots/" className="underline" target="_blank" rel="noopener noreferrer">Waste Depots</a>.</p>
        <p className="my-4">Three items every other week means a whole-house cleanout can take months at the curb. We clear it all in one visit from inside your home.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Bin or junk removal?</h2>
        <p className="my-4">Searching for a dumpster in Richmond Hill? A bin makes sense when you&apos;ll be filling it yourself over several weeks. If you want everything gone in one visit, we carry it out, load it and haul it away. You don&apos;t have to load or return anything. Want a trailer you can fill yourself? See our <Link href="/services/dump-trailer-rental" className="font-semibold underline">dump trailer rental</Link>. For a renovation, see <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Junk removal services in Richmond Hill</h2>
        <p className="my-4"><Link href="/services/furniture-removal" className="font-semibold underline">Furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link>, <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>, <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas. We also remove carpet and clear storage units, and we donate and recycle salvageable items.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How booking works</h2>
        <p className="my-4">Text photos to <PhoneLink className="font-bold underline underline-offset-2" />, email <EmailLink className="font-bold underline underline-offset-2" /> or fill out the <Link href="/contact" className="font-semibold underline">quote form</Link>. We reply with a free quote and pickup times. We&apos;re available from 8am to 10pm, 7 days a week, and we accept cash, credit, debit and e-transfer.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Nearby service areas</h2>
        <p className="my-4">Richmond Hill sits between <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link> to the west and <Link href="/service-areas/markham" className="font-semibold underline">Markham</Link> to the east, with <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link> to the south, <Link href="/service-areas/aurora" className="font-semibold underline">Aurora</Link> to the north and <Link href="/service-areas/stouffville" className="font-semibold underline">Stouffville</Link> to the northeast. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} faqHeading="Questions about junk removal in Richmond Hill" />
    </main>
  )
}
