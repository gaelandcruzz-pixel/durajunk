import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, CityLinks, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { EMERGENCY_FEE, SERVICE_AREA } from '../../lib/site'

export const metadata: Metadata = {
  title: { absolute: 'Furniture & Couch Removal Toronto & GTA | DuraJunk' },
  description:
    'Couch, sofa or dresser to go? DuraJunk carries furniture out of Toronto & GTA homes and condos and hauls it away. Text photos for an upfront price.',
  alternates: { canonical: '/services/furniture-removal' },
}

const faqs = [
  {
    q: 'How much does furniture removal cost?',
    a: `Pricing is based on volume, meaning how much space your furniture takes up in our truck. Call or text for a quote. Text us photos and we will send a clear price before any work begins. The final price is confirmed on-site. ${SERVICE_AREA} ${EMERGENCY_FEE}`,
  },
  {
    q: 'Can you remove a couch from a basement or an upper floor?',
    a: 'Yes. Our two-person crew carries furniture out from basements, upper floors and condo units. Let us know about stairs, tight turns or elevators when you send photos.',
  },
  {
    q: 'Will my old furniture be donated?',
    a: 'If it is clean and in good condition, we donate usable furniture to local charities whenever possible. Broken, heavily worn or infested pieces cannot be donated.',
  },
  {
    q: 'Can you remove furniture from a Toronto condo?',
    a: 'Yes. If your building requires a service elevator or loading dock booking, reserve it first and tell us the booked window.',
  },
]

export default function FurnitureRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/furniture-removal#service',
        name: 'Furniture and Couch Removal',
        serviceType: 'Furniture Removal',
        url: 'https://durajunk.ca/services/furniture-removal',
        description: 'Furniture removal from homes and condos across Toronto and the GTA, including sofas, dressers, bed frames and dining sets.',
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Furniture Removal', url: 'https://durajunk.ca/services/furniture-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />

      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Furniture removal</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Furniture Removal in Toronto and the GTA</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            An old couch in the basement, a sectional that won&apos;t fit through the door, a bedroom set left behind. DuraJunk removes unwanted furniture from homes, condos and apartments across Toronto and the GTA. Text us photos, get a clear price, and our two-person crew handles the lifting, loading and hauling.
          </p>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
          <p className="text-gray-400 text-sm mt-6">
            <Link href="/pricing" className="underline">How quotes work</Link>. Call or text for a quote.
          </p>
        </div>
      </section>

      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What&apos;s included</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Carrying furniture out from a main floor, basement, upper floor or condo</li>
            <li>Loading and hauling everything away</li>
            <li>Donating usable pieces to local charities and recycling what we can</li>
          </ul>
          <p className="mt-3">You don&apos;t need to drag anything to the curb. If a piece may not fit a doorway, send a photo of the stairs or elevator and we&apos;ll tell you how we&apos;ll handle it before we quote.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Furniture we remove</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Couches, sofas, loveseats, sectionals, sofa beds and futons</li>
            <li>Recliners, armchairs, dressers, wardrobes and armoires</li>
            <li>Bed frames, headboards, bunk beds, dining sets and hutches</li>
            <li>Desks, filing cabinets, bookshelves, tables and patio furniture</li>
            <li>Office furniture, including cubicle panels and conference tables</li>
          </ul>
          <p className="mt-3">Mattresses are a common add-on. See <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">How it works</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Text photos to 905-782-6332, email info@durajunk.ca, or use the quote form. A photo of the stairs or elevator helps.</li>
            <li>Pricing is based on volume. Call or text for a quote. {SERVICE_AREA}</li>
            <li>Same-day and next-day pickup when the schedule allows. In a condo, book the service elevator and tell us the window.</li>
            <li>Our two-person crew carries the furniture out and loads the truck.</li>
          </ol>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Couches, condos and basements</h2>
          <p>A couch is rarely too heavy for two people. The hard part is the route out: narrow hallways, basement stairs that turn, and condo elevators. Sectionals usually come apart into pieces. Sofa beds and power recliners are heavier because of the frame or motor. Tell us about stairs and tight doorways when you book.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Where old furniture goes</h2>
          <p>Usable furniture is donated to local charities whenever possible. Broken, heavily stained or infested pieces can&apos;t be donated. Those are handled with licensed disposal partners. Read more about <Link href="/blog/what-happens-to-your-junk" className="font-semibold underline">what happens to your junk</Link>.</p>
          <p className="mt-3">Please tell us before we arrive if furniture has bed bugs or another pest problem so we can tell you whether we can take it.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Toronto pickup rules</h2>
          <p>Houses with City curbside collection can set furniture beside the garbage bin on collection day. Sofa bed frames should be tied so they don&apos;t spring open. Condos on private collection aren&apos;t eligible for that City pickup. Sources: <a className="underline" href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/">City of Toronto – Oversized &amp; Metal Items</a> and <a className="underline" href="https://www.toronto.ca/services-payments/recycling-organics-garbage/apartments-condos-co-ops/opt-in-or-out-of-city-collection-services/">opt in or out of City collection</a>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Across Toronto and the GTA</h2>
          <CityLinks />
          <p className="mt-4">Related: <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>.</p>
        </section>
      </article>
      <PageEnd heading="Need furniture gone?" subheading="Text photos for a fast quote. Call or text for a quote. The final price is confirmed on-site." faqs={faqs} />
    </main>
  )
}
