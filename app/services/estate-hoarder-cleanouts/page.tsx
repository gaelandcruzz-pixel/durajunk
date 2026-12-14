import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, PhoneLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { PHONE_DISPLAY } from '../../lib/site'

const DESCRIPTION =
  'Respectful estate and hoarder cleanouts across Toronto and the GTA. We clear the home room by room, at your pace. Same-day service. Free quote.'

export const metadata: Metadata = {
  title: { absolute: 'Estate & Hoarder Cleanouts Toronto & GTA | DuraJunk' },
  description: DESCRIPTION,
  alternates: { canonical: '/services/estate-hoarder-cleanouts' },
}

const faqs = [
  {
    q: 'Do I need to be there during the cleanout?',
    a: "No. Family presence is preferred so you can point out what to keep, but it isn't required. If you can't be there, arrange access with us ahead of time.",
  },
  {
    q: 'What if there are valuables mixed in?',
    a: "Go through the property first and set aside what matters. If we find something that looks valuable, we'll flag it before removing it.",
  },
  {
    q: 'Can you clear the whole property in one visit?',
    a: "For most homes, one or two visits. Very large properties may need another trip. We'll give you a realistic assessment when we quote.",
  },
  {
    q: 'Do you handle hoarding situations?',
    a: 'Yes, with discretion and without judgement. We work room by room at a pace that suits you, including homes with bed bugs.',
  },
  {
    q: 'Can you work to a listing or closing date?',
    a: `Often, yes. Same-day service is available anywhere within 100 km of Toronto. Call or text ${PHONE_DISPLAY} with your date.`,
  },
  {
    q: 'How is an estate cleanout quoted?',
    a: 'We give a free quote before any work starts, from photos or an in-person look. We accept cash, credit, debit and e-transfer. Sorting and sweeping are available for an extra fee.',
  },
]

export default function EstateHoarderCleanoutsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/estate-hoarder-cleanouts#service',
        name: 'Estate and Hoarder Cleanouts in Toronto and the GTA',
        serviceType: 'Estate and Hoarder Cleanouts in Toronto and the GTA',
        url: 'https://durajunk.ca/services/estate-hoarder-cleanouts',
        description: DESCRIPTION,
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Estate and Hoarder Cleanouts in Toronto and the GTA', url: 'https://durajunk.ca/services/estate-hoarder-cleanouts' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Service</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Estate and Hoarder Cleanouts in Toronto and the GTA</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
        <p className="my-4">Clearing a home after a loss, before a move into care, or ahead of a sale is hard enough without the physical work of emptying every room. When belongings have built up over many years, it can feel overwhelming. DuraJunk handles estate cleanouts and hoarder cleanouts across Toronto and the GTA with patience and discretion. We work at your pace, room by room, and take care of the lifting, loading and hauling. Call or text <PhoneLink className="font-bold underline underline-offset-2" /> for a free quote.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">A respectful, discreet approach</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li>We follow your instructions about what stays and what goes.</li>
          <li>We work through the home one room at a time, so nothing is rushed.</li>
          <li>If we come across documents, photos or jewellery, we set them aside and point them out before removing anything nearby.</li>
          <li>Family members are welcome to be there during the cleanout, and it&apos;s preferred, but it isn&apos;t required. If you can&apos;t be there, we&apos;ll arrange access with you ahead of time.</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">When families call us for a cleanout</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li>A family member has passed away and the property needs to be cleared</li>
          <li>A parent is moving into assisted living or long-term care</li>
          <li>You&apos;re the executor of an estate and need to prepare the property for sale</li>
          <li>You&apos;ve inherited a home and need it cleared before moving in or listing it</li>
          <li>Belongings have built up over the years and the home needs a careful, thorough cleanout</li>
          <li>A landlord or property manager needs a unit cleared</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">For executors, realtors and lawyers</h2>
        <p className="my-4">A house cleanout is often one of the last steps before a listing or a closing, and the timeline is usually tight. We can work to your date and leave the property broom-clean for staging, inspection or sale. If your building or the buyer&apos;s agent needs proof of insurance, we are $2M insured and can provide a certificate of insurance.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What&apos;s included</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li>All furniture: beds, dressers, sofas, tables, chairs and shelving</li>
          <li>Appliances: fridges, stoves, washers, dryers and microwaves</li>
          <li>Clothing and personal effects, bagged for donation or disposal</li>
          <li>Kitchen contents, décor, lamps and household items</li>
          <li>Garage, basement, attic and storage area contents</li>
          <li>Heavy and awkward items such as pianos, pool tables, hot tubs and sheds</li>
          <li>Carpet removal if needed</li>
          <li>Sorting and sweeping are available for an extra fee</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Hoarder cleanouts</h2>
        <p className="my-4">Hoarding is about more than clutter. We don&apos;t judge, and we don&apos;t rush. We work room by room, at a pace that suits you, and we can handle homes with narrow paths, blocked doors or pests, including bed bugs. If you&apos;re worried about what we&apos;ll find, tell us when you call. It won&apos;t surprise us.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How the cleanout works</h2>
        <ol className="list-decimal pl-5 space-y-2 my-4">
          <li><strong>Get in touch.</strong> Call or text <PhoneLink className="font-bold underline underline-offset-2" />, email <EmailLink className="font-bold underline underline-offset-2" /> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. Photos help us understand the size of the job.</li>
          <li><strong>Get a free quote.</strong> We quote before any work starts. In-person inspections are also available, and same-day service is available within 100 km of Toronto.</li>
          <li><strong>Sort what matters.</strong> Family members can go through the home first and set aside keepsakes, documents and valuables.</li>
          <li><strong>We clear the home.</strong> We work room by room and leave the space broom-clean. We accept cash, credit, debit and e-transfer.</li>
        </ol>
        <p className="my-4">Most homes can be cleared in one or two visits. Very large properties may need more, and we&apos;ll give you a realistic assessment when we quote.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Keep, donate, recycle</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Keep:</strong> heirlooms, photos, important documents and anything of value to the family.</li>
          <li><strong>Donate:</strong> usable furniture, clothing, kitchenware, books and working electronics. We donate and recycle salvageable items.</li>
          <li><strong>Remove:</strong> everything broken, worn out or no longer needed.</li>
        </ul>
        <p className="my-4">Appliances, electronics and scrap metal are recycled wherever possible. Read more about <Link href="/blog/what-happens-to-your-junk" className="font-semibold underline">what happens to your junk</Link> and our <Link href="/blog/estate-cleanout-guide-brampton" className="font-semibold underline">estate cleanout guide</Link>.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Estate cleanouts in Toronto condos and houses</h2>
        <p className="my-4">Toronto estates range from downtown condo units to older detached homes with basements, attics and garages. Condos usually require a service elevator or loading dock booking, so check with your concierge or property manager. In older houses, narrow stairs and tight hallways slow the move, so we plan the route first.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where we clear homes</h2>
        <p className="my-4">We handle cleanouts across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/scarborough" className="font-semibold underline">Scarborough</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill</Link>, <Link href="/service-areas/markham" className="font-semibold underline">Markham</Link>, <Link href="/service-areas/stouffville" className="font-semibold underline">Stouffville</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link>, <Link href="/service-areas/hamilton" className="font-semibold underline">Hamilton</Link> and everywhere within 100 km of Toronto. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} faqHeading="Questions about estate cleanouts" />
    </main>
  )
}
