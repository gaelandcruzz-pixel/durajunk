import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: 'Furniture & Appliance Removal Toronto & GTA | DuraJunk' },
  description:
    "Couches, mattresses, fridges and washers picked up across Toronto and the GTA. Same-day service. Call or text 905-782-6332 for a quote.",
  alternates: { canonical: '/services/furniture-removal' },
}

const faqs = [
  {
    "q": "How much does furniture removal cost?",
    "a": "We give you a quote before any work starts. Call or text (905) 782-6332 for a quote. Pricing is based on volume, meaning how much space your furniture takes up in our truck. We accept cash, credit, debit and e-transfer. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Can you remove a couch from a basement or an upper floor?",
    "a": "Yes. We carry furniture out from basements, upper floors and condo units. Let us know about stairs, tight turns or elevators when you send photos."
  },
  {
    "q": "Do you take furniture apart to get it out?",
    "a": "Sectionals often separate into pieces, which makes tight corners easier."
  },
  {
    "q": "Will my old furniture be donated?",
    "a": "If it's clean and in good condition, we donate or recycle salvageable furniture. Broken, heavily worn or infested pieces can't be donated."
  },
  {
    "q": "Can you remove furniture from a Toronto condo?",
    "a": "Yes. If your building requires a service elevator or loading dock booking, reserve it first and tell us the booked window."
  }
]

export default function FurnitureRemovalPage() {
  return (
    <main className="min-h-screen text-[#17120F]">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/furniture-removal#service',
        name: "Furniture & Appliance Removal in Toronto & the GTA",
        serviceType: "Furniture & Appliance Removal in Toronto & the GTA",
        url: 'https://durajunk.ca/services/furniture-removal',
        description: "Couch, sofa or dresser to go? DuraJunk carries furniture out of Toronto & GTA homes and condos and hauls it away. Text photos for a quote.",
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Services", url: 'https://durajunk.ca/services' },
        { name: "Furniture & Appliance Removal in Toronto & the GTA", url: 'https://durajunk.ca/services/furniture-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="page-hero">
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow">Service</p>
          <h1 className="page-h1">Furniture & Appliance Removal in Toronto & the GTA</h1>
          <ContactLine className="mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">An old couch in the basement, a sectional that won&apos;t fit through the door, a fridge in the kitchen, a washer that has quit. DuraJunk removes furniture and appliances from homes, condos and apartments across Toronto and the GTA. That includes couches, sofas, mattresses, fridges, freezers, washers, dryers and hot tubs. Text a photo of your junk for an upfront quote, and we handle the lifting, loading and hauling.</p>
          <p className="my-4">Single items are welcome. See <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link>, <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link> and <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> for the details on each.</p>
          <p className="my-4"><strong>Call or text (905) 782-6332</strong> · <strong>Email <EmailLink className="font-bold underline underline-offset-2" /></strong> · Open 8am–10pm, 7 days a week</p>
          <p className="my-4"><a href="tel:9057826332" className="underline">Call (905) 782-6332</a> · <Link href="/contact" className="font-semibold underline">Call or text for a quote</Link></p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What's Included in Furniture Removal</h2>
          <p className="my-4">You point to what's going, and we do the rest:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Carrying furniture out from the room it's in, whether that's a main floor, basement, upper floor or condo unit</li><li>Taking apart pieces that won't fit through a doorway, stairwell or elevator where needed</li><li>Loading and hauling everything away</li><li>Donating and recycling salvageable pieces</li></ul>
          <p className="my-4">You don't need to drag anything to the curb or the garage.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Furniture We Remove</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Couches, sofas, loveseats and sectionals</li><li>Sofa beds, futons and pull-out couches</li><li>Recliners, armchairs and accent chairs</li><li>Dressers, wardrobes and armoires</li><li>Bed frames, headboards and bunk beds</li><li>Dining tables, chairs and hutch cabinets</li><li>Desks, filing cabinets, bookshelves and shelving units</li><li>Coffee tables, end tables and TV stands</li><li>Patio furniture</li><li>Office furniture, including cubicle panels and conference tables</li></ul>
          <p className="my-4">Mattresses are a common add-on. See <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How Furniture Removal Works</h2>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li><strong>Send photos.</strong> Text photos of the furniture to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>, or use our <Link href="/contact" className="font-semibold underline">quote form</Link>. A photo of the stairs, hallway or elevator helps us plan the carry.</li><li><strong>Get a quote.</strong> We give you a quote before any work starts. Call or text (905) 782-6332 for a quote. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</li><li><strong>Pick a time.</strong> We offer same-day and next-day pickup. In a condo, book your building's service elevator first and tell us the window.</li><li><strong>We carry it out and haul it away.</strong> We remove the furniture from wherever it sits and load the truck.</li></ol>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Couch and Sofa Removal in Toronto Condos, Walk-Ups and Basements</h2>
          <p className="my-4">A couch is rarely too heavy for two people. What makes a pickup harder is the route out. Toronto has a lot of older houses with narrow hallways and basement stairs that turn halfway down, plus plenty of condos and walk-up apartments where furniture has to travel by elevator or up and down several flights.</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Sectionals</strong> usually come apart into two or three pieces, which makes them easier to move around corners.</li><li><strong>Sofa beds and power recliners</strong> are heavier than they look because of the steel frame or motor inside. Mention them when you ask for a price.</li><li><strong>Condos</strong> often need a booked service elevator and a loading dock window. Ask your concierge or property manager about their rules.</li><li><strong>Basements</strong> with a tight stair turn sometimes mean a piece has to be partly taken apart to come out.</li></ul>
          <p className="my-4">If it came in through the door, we can usually get it out. Tell us about stairs, elevators and narrow doorways when you book.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where Your Old Furniture Goes</h2>
          <p className="my-4">We donate and recycle salvageable furniture. Sofas, chairs, beds, dressers, tables and shelving in good condition are the kinds of pieces that commonly get donated. Furniture that is broken, heavily stained, mouldy or infested can't be accepted by donation centres, so it goes to disposal facilities. Read more about <Link href="/blog/what-happens-to-your-junk" className="font-semibold underline">what happens to your junk</Link>.</p>
          <p className="my-4">Tell us about the condition of the furniture when you send photos. Hazardous materials aren't accepted.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Toronto's Furniture Pickup Rules</h2>
          <p className="my-4">If you live in a house with City of Toronto curbside collection, the City picks up oversized items such as furniture set out beside your garbage bin on your garbage collection day, with no appointment or garbage tag needed. Sofa bed frames should be tied down so they don't spring open. Condo and apartment buildings that use private waste collection aren't eligible for City oversized-item pickup. Sources: <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Oversized &amp; Metal Items</a> and <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/apartments-condos-co-ops/opt-in-or-out-of-city-collection-services/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Opt In or Out of City Collection Services</a>.</p>
          <p className="my-4">City pickup works if you can carry the furniture to the curb yourself and wait for collection day. DuraJunk carries it out from the room it's in, so you don't have to move it to the curb.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Furniture Removal Across Toronto and the GTA</h2>
          <p className="my-4">We remove furniture across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>. Our service area runs from Hamilton to Ajax and north to Barrie. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Text photos to <strong>(905) 782-6332</strong>, email <strong><EmailLink className="font-bold underline underline-offset-2" /></strong>, or <Link href="/contact" className="font-semibold underline">request a quote online</Link>. Open 8am–10pm, 7 days a week.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
