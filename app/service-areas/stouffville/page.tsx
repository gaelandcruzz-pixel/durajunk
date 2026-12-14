import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, PhoneLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { PHONE_DISPLAY } from '../../lib/site'

const DESCRIPTION = `Junk removal and estate cleanouts in Stouffville, from Main Street to Ballantrae and Musselman's Lake. Same-day service. Free quote: ${PHONE_DISPLAY}.`

export const metadata: Metadata = {
  title: { absolute: 'Junk Removal Stouffville | Estate Cleanouts | DuraJunk' },
  description: DESCRIPTION,
  alternates: { canonical: '/service-areas/stouffville' },
}

const faqs = [
  {
    q: 'Do you do estate cleanouts in Stouffville?',
    a: 'Yes. We clear whole homes, garages and outbuildings room by room, set aside documents and valuables for you, and leave the property broom-clean. Family presence is preferred but not required.',
  },
  {
    q: 'Do I need an appointment for large-item pickup in Stouffville?',
    a: "Yes. Since December 29, 2025, the Town collects large and bulk items by appointment only, booked with GFL at 1-866-421-5625. Items put out without one won't be collected.",
  },
  {
    q: 'When is the booking deadline for large items?',
    a: 'No later than noon on the Monday of collection week. The Town collects up to five large items per pickup.',
  },
  {
    q: 'Does Stouffville pick up construction and demolition waste?',
    a: 'No. The Town asks residents to take it to a waste and recycling depot. We remove it from your property.',
  },
  {
    q: 'Do you offer same-day junk removal in Stouffville?',
    a: `Yes. Call or text ${PHONE_DISPLAY} in the morning to check same-day availability for your address.`,
  },
  {
    q: "Do you serve Whitchurch-Stouffville, Ballantrae and Musselman's Lake?",
    a: 'Yes. The whole town is within our 100 km service area.',
  },
]

export default function StouffvillePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/stouffville#service',
        name: 'Junk Removal in Stouffville',
        serviceType: 'Junk Removal',
        url: 'https://durajunk.ca/service-areas/stouffville',
        description: DESCRIPTION,
        area: { '@type': 'City', name: 'Stouffville' },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Service Areas', url: 'https://durajunk.ca/service-areas' },
        { name: 'Junk Removal in Stouffville', url: 'https://durajunk.ca/service-areas/stouffville' },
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
        <p className="my-4">Stouffville, in the Town of Whitchurch-Stouffville, sits northeast of Markham, with a small historic downtown on Main Street and rural communities such as Ballantrae and Musselman&apos;s Lake to the north. DuraJunk serves the whole town and the area around it, including Gormley, Bethesda, Vandorf and Goodwood. We remove furniture, appliances, garbage, renovation debris and household clutter, and we handle whole-home estate cleanouts. Same-day service is available. Text photos to <PhoneLink className="font-bold underline underline-offset-2" /> for a free quote.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Stouffville communities we serve</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Downtown Stouffville:</strong> the walkable core around Main Street, Memorial Park and the Stouffville GO station</li>
          <li><strong>Newer subdivisions</strong> around the edges of the urban area</li>
          <li><strong>Ballantrae:</strong> a semi-rural area with larger lots</li>
          <li><strong>Musselman&apos;s Lake:</strong> a small lakeside community</li>
          <li><strong>Gormley, Bethesda, Vandorf and Goodwood:</strong> rural and estate-property areas</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Downtown homes, new builds and rural properties</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Downtown and established streets.</strong> Older homes near Main Street can have narrow staircases and basements full of stored items. Getting a heavy couch out takes planning, and we do the lifting.</li>
          <li><strong>Newer subdivisions.</strong> New homes bring move-in packaging and furniture that didn&apos;t fit the new layout. Garage cleanouts are common here, and our <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> handle them.</li>
          <li><strong>Rural and estate properties.</strong> Properties around Ballantrae, Gormley and Bethesda often have outbuildings, sheds and a lot of stored items. We take apart old sheds, pergolas and decks and haul the lumber away, see <Link href="/services/demolition" className="font-semibold underline">demolition</Link>.</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Estate cleanouts in Stouffville</h2>
        <p className="my-4">Clearing a family home, a farmhouse or a large property after a loss, a sale or a move into care is a lot to take on. DuraJunk handles <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> in Stouffville and the surrounding area with patience and discretion. We work room by room, through the house, garage and outbuildings, and we set aside documents, photos and anything that looks valuable until you&apos;ve seen it. Family members are welcome to be there and it&apos;s preferred, but not required. We donate and recycle salvageable items and leave the property broom-clean. Sorting and sweeping are available for an extra fee.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Stouffville&apos;s appointment-only large-item pickup</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Appointment only.</strong> Since December 29, 2025, large and bulk items are collected by appointment only, booked with GFL at 1-866-421-5625. Items placed at the curb without an appointment won&apos;t be collected.</li>
          <li><strong>Booking deadline.</strong> Requests must be made by noon on the Monday of collection week.</li>
          <li><strong>Five items per pickup.</strong></li>
          <li><strong>Appliances and metal items</strong> also need a scheduled pickup. The Town lists large kitchen appliances, furnaces, hot water heaters and storage sheds.</li>
          <li><strong>Construction and demolition waste</strong> isn&apos;t picked up. The Town asks residents to take it to a waste and recycling depot.</li>
        </ul>
        <p className="my-4">Source: Town of Whitchurch-Stouffville, <a href="https://www.townofws.ca/live/garbage-recycling-and-composting/large-and-bulk-items/" className="underline" target="_blank" rel="noopener noreferrer">Large and Bulk Items</a>; <a href="https://www.townofws.ca/live/garbage-recycling-and-composting/large-and-bulk-items/appliance-pickup/" className="underline" target="_blank" rel="noopener noreferrer">Appliance Pickup</a>.</p>
        <p className="my-4">Missing the Monday noon deadline means waiting for another collection week. If you need it gone sooner, have more than five items, or have renovation debris, we pick up from inside your home or property.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Junk removal and garbage removal services</h2>
        <p className="my-4">For single items: <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>. For bigger jobs: garage and basement cleanouts, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link> and estate cleanouts. We also take hot tubs (<Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link>), sheds, decks, fences and pergolas (<Link href="/services/demolition" className="font-semibold underline">demolition</Link>). We remove garbage, junk and household waste from inside homes, garages, basements and yards.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How booking works</h2>
        <p className="my-4">Text photos to <PhoneLink className="font-bold underline underline-offset-2" />, email <EmailLink className="font-bold underline underline-offset-2" /> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. We give a free quote before any work starts. We answer 8am to 10pm, 7 days a week, and accept cash, credit, debit and e-transfer. We&apos;re licensed and $2M insured.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Nearby service areas</h2>
        <p className="my-4">Stouffville is north of <Link href="/service-areas/markham" className="font-semibold underline">Markham</Link> and east of <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill</Link>, with <Link href="/service-areas/aurora" className="font-semibold underline">Aurora</Link> and <Link href="/service-areas/newmarket" className="font-semibold underline">Newmarket</Link> farther to the northwest. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} faqHeading="Questions about junk removal in Stouffville" />
    </main>
  )
}
