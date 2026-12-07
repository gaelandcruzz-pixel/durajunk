import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: 'Junk Removal Toronto | Condos, Homes & Cleanouts | DuraJunk' },
  description:
    'Junk removal across Toronto, from downtown condos to Scarborough homes. Text photos for an upfront price. Minimum load from $100. Call 905-782-6332.',
  alternates: { canonical: '/service-areas/toronto' },
}

const faqs = [
  {
    q: 'How much does junk removal cost in Toronto?',
    a: 'Pricing is based on volume, meaning how much space your items take up in our truck. Minimum load from $100. Text us photos and we will give you a clear price before any work begins. The final price is confirmed on-site. A travel fee may apply beyond 60 km from downtown Toronto. Call or text for that price.',
  },
  {
    q: 'Do you remove junk from Toronto condos?',
    a: 'Yes. We remove furniture, appliances and household junk from condos and apartments across Toronto. If your building requires a service elevator or loading dock booking, reserve it first and tell us the window so we can plan around it.',
  },
  {
    q: 'Does the City of Toronto pick up furniture and mattresses?',
    a: 'For houses with City curbside collection, yes. The City picks up oversized items such as furniture, mattresses and appliances set out beside your garbage bin on garbage day. Condo and apartment buildings that use private collection are not eligible. Details: https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/',
  },
  {
    q: 'Do you offer same-day junk removal in Toronto?',
    a: 'We offer same-day and next-day pickup. Call or text 905-782-6332 in the morning and we can often be there the same day. For condos, check your building elevator availability first.',
  },
  {
    q: 'What items can you not take?',
    a: 'Hazardous items are handled with licensed disposal partners. We do not take paint, solvents, chemicals, pesticides, propane tanks, compressed gas, asbestos, or medical and biological waste in the household load.',
  },
  {
    q: 'Do you donate or recycle items?',
    a: 'Yes. We donate usable items to local charities and recycle materials wherever possible, including appliances, electronics and scrap metal.',
  },
]

export default function TorontoPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/toronto#service',
        name: 'Junk Removal in Toronto',
        serviceType: 'Junk Removal',
        url: 'https://durajunk.ca/service-areas/toronto',
        description: 'Junk removal across Toronto for condos, houses, apartments and businesses.',
        area: {
          '@type': 'City',
          name: 'Toronto',
          containedInPlace: { '@type': 'AdministrativeArea', name: 'Ontario' },
        },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Service Areas', url: 'https://durajunk.ca/service-areas' },
        { name: 'Toronto', url: 'https://durajunk.ca/service-areas/toronto' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Toronto junk removal</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Toronto for Condos, Houses and Cleanouts</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">Need a couch carried out of a downtown condo, a fridge hauled up from a basement, or a house cleared before it is listed? DuraJunk removes junk across Toronto, from the waterfront to Scarborough, North York and Etobicoke. Text us photos and we send a clear price. We do the lifting, and donate or recycle what we can.</p>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Toronto junk removal services</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><Link className="font-semibold underline" href="/services/furniture-removal">Furniture removal</Link>: sofas, sectionals, dressers and dining sets.</li>
            <li><Link className="font-semibold underline" href="/services/appliance-removal">Appliance removal</Link>: fridges, freezers, stoves, washers, dryers and dishwashers.</li>
            <li><Link className="font-semibold underline" href="/services/mattress-removal">Mattress removal</Link>: single mattresses up to king, plus box springs and bed frames.</li>
            <li><Link className="font-semibold underline" href="/services/hot-tub-removal">Hot tub removal</Link>: backyard hot tubs, covers and steps.</li>
            <li><Link className="font-semibold underline" href="/services/construction-debris-removal">Construction and renovation debris removal</Link>: drywall, lumber, tile, flooring and cabinets.</li>
            <li><Link className="font-semibold underline" href="/services/garage-basement-cleanout">Garage and basement cleanouts</Link>.</li>
            <li><Link className="font-semibold underline" href="/services/estate-hoarder-cleanouts">Estate and hoarder cleanouts</Link>: respectful whole-home cleanouts.</li>
            <li>Carpet removal, storage unit cleanouts and office cleanouts.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Neighbourhoods we serve</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Downtown and midtown: Entertainment District, CityPlace, Harbourfront, Liberty Village, Yorkville, the Annex, Kensington Market, Cabbagetown and Yonge–Eglinton.</li>
            <li>West end: Parkdale, Roncesvalles, Bloor West Village, High Park and the Junction.</li>
            <li>East end: Riverdale, Leslieville, the Danforth, the Beaches and East York.</li>
            <li>North York, including Willowdale and Don Mills.</li>
            <li>Etobicoke, including Mimico and Rexdale.</li>
            <li>Scarborough, including Agincourt.</li>
          </ul>
          <p className="mt-3">
            <Link className="font-semibold underline" href="/service-areas/north-york">Junk removal in North York</Link>
            {' and '}
            <Link className="font-semibold underline" href="/service-areas/etobicoke">junk removal in Etobicoke</Link> have their own pages.
          </p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Condo and apartment junk removal</h2>
          <h3 className="font-bold text-xl text-gray-900 mb-2">Book the service elevator</h3>
          <p>Most buildings ask residents to reserve the service elevator through the concierge. Ask how much notice they need, then tell us the booked window.</p>
          <h3 className="font-bold text-xl text-gray-900 mt-4 mb-2">Loading docks and parking</h3>
          <p>Many downtown buildings use a loading dock with a set slot. Older streets may be permit parking or a narrow laneway. Tell us where a truck can stop.</p>
          <h3 className="font-bold text-xl text-gray-900 mt-4 mb-2">Insurance for your building</h3>
          <p>Some boards ask for proof of insurance before a crew uses the elevator. Ask us what paperwork your building needs and we will tell you what we can send. We don&apos;t publish a promise to name a condo corporation on a certificate.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Toronto bulky-item rules</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Houses with City collection: oversized furniture, mattresses and appliances go beside the bin on garbage day. Appliance doors must come off first. <a className="underline" href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/">Oversized &amp; Metal Items</a>.</li>
            <li>Condos that opt out of City collection are not eligible for that pickup. <a className="underline" href="https://www.toronto.ca/services-payments/recycling-organics-garbage/apartments-condos-co-ops/opt-in-or-out-of-city-collection-services/">Opt in or out of City collection</a>.</li>
            <li>Renovation waste such as drywall, lumber and cabinets is not curbside. The City points residents to a Drop-Off Depot or a private company.</li>
          </ul>
          <p className="mt-3">City pickup works if you can get the item to the curb and wait for collection day. We are the easier option from a condo, basement or upper floor, or when the building does not get City collection.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What we take and where it goes</h2>
          <p>Usable furniture, household items, clothing and working electronics are donated to local charities when we can. Appliances go to recyclers. Electronics go through Ontario&apos;s electronic stewardship program. Scrap metal goes to metal recyclers. Mattresses go to mattress recyclers when available. Hazardous items are handled with licensed disposal partners. We don&apos;t take paint, solvents, chemicals, pesticides, propane, asbestos, or medical and biological waste. Toronto residents can use a City Drop-Off Depot for household hazardous waste.</p>
          <p className="mt-3">Read <Link className="font-semibold underline" href="/blog/what-happens-to-your-junk">what happens to your junk</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">How booking works</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Text photos to 905-782-6332, email info@durajunk.ca, or use the quote form. Mention the floor and any elevator rules.</li>
            <li>We price by how much of the truck the items fill. Minimum load from $100. A travel fee may apply beyond 60 km from downtown Toronto. Call or text for that price. The final price is confirmed on-site.</li>
            <li>Same-day and next-day pickup when the schedule allows. In condos, the elevator booking usually sets the date.</li>
            <li>Our two-person crew carries everything out. You don&apos;t lift it.</li>
          </ol>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why people in Toronto call</h2>
          <p>You get an upfront price, a two-person crew, and same-day or next-day pickup when we have a slot. See real work on the <Link className="font-semibold underline" href="/jobs">jobs page</Link>, including a <Link className="font-semibold underline" href="/jobs/backyard-cleanout-toronto">backyard junk cleanout in Toronto</Link>.</p>
        </section>
        <p>
          Nearby: <Link className="underline" href="/service-areas/brampton">Brampton</Link>
          {' · '}<Link className="underline" href="/service-areas/mississauga">Mississauga</Link>
          {' · '}<Link className="underline" href="/service-areas/vaughan">Vaughan</Link>
          {' · '}<Link className="underline" href="/service-areas/oakville">Oakville</Link>
          {' · '}<Link className="underline" href="/service-areas/milton">Milton</Link>
        </p>
      </article>
      <PageEnd heading="Ready to clear it out?" subheading="Text photos for a fast quote. Minimum load from $100. The final price is confirmed on-site." faqs={faqs} />
    </main>
  )
}
