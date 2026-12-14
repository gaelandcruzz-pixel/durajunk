import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, PhoneLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { PHONE_DISPLAY } from '../../lib/site'

const DESCRIPTION = `Junk removal across Toronto, from downtown condos to Scarborough and Etobicoke homes. Same-day pickup, free quote. Text photos to ${PHONE_DISPLAY}.`

export const metadata: Metadata = {
  title: { absolute: 'Junk Removal Toronto | Same-Day Pickup | DuraJunk' },
  description: DESCRIPTION,
  alternates: { canonical: '/service-areas/toronto' },
}

const faqs = [
  {
    q: 'Do you offer same-day junk removal in Toronto?',
    a: `Yes. Same-day service is available anywhere within 100 km of Toronto. Call or text ${PHONE_DISPLAY} in the morning with photos. For condos, check your building's elevator availability first.`,
  },
  {
    q: 'Do you remove junk from Toronto condos?',
    a: "Yes. Book the service elevator or loading dock first and tell us the window. If your building needs proof of insurance, we can provide a certificate of insurance.",
  },
  {
    q: 'Does the City of Toronto pick up furniture and mattresses?',
    a: "For houses with City curbside collection, yes, as oversized items beside the garbage bin on garbage day. Condos and apartments with private collection aren't eligible.",
  },
  {
    q: 'How do I get a quote?',
    a: `Text photos to ${PHONE_DISPLAY} or use the quote form. We give a free quote before any work starts. We accept cash, credit, debit and e-transfer.`,
  },
  {
    q: "What can't you take?",
    a: 'Hazardous waste such as paint, solvents, chemicals and pesticides, propane tanks, asbestos-containing materials, and medical or biological waste.',
  },
  {
    q: 'Do you donate or recycle?',
    a: 'Yes. We donate and recycle salvageable items, including usable furniture, appliances and electronics.',
  },
  {
    q: 'Do you offer emergency junk removal appointments?',
    a: 'Emergency appointments have an extra fee, disclosed after an in-person inspection.',
  },
]

export default function TorontoPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/toronto#service',
        name: 'Junk Removal in Toronto for Condos, Houses and Cleanouts',
        serviceType: 'Junk Removal',
        url: 'https://durajunk.ca/service-areas/toronto',
        description: DESCRIPTION,
        area: { '@type': 'City', name: 'Toronto for Condos, Houses and Cleanouts' },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Service Areas', url: 'https://durajunk.ca/service-areas' },
        { name: 'Junk Removal in Toronto for Condos, Houses and Cleanouts', url: 'https://durajunk.ca/service-areas/toronto' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">toronto</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Toronto for Condos, Houses and Cleanouts</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
        <p className="my-4">Need a couch carried out of a CityPlace condo, a fridge hauled up a basement staircase in East York, or a whole house cleared before it hits the market? DuraJunk removes junk across Toronto, from the waterfront towers to Scarborough, North York and Etobicoke. Text photos to <PhoneLink className="font-bold underline underline-offset-2" /> and we&apos;ll send a free quote before any work starts. We do the lifting, loading and hauling, and we donate or recycle what we can.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Junk removal services in Toronto</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><Link href="/services/furniture-removal" className="font-semibold underline">Furniture removal</Link>: sofas, sectionals, dressers, dining sets</li>
          <li><Link href="/services/appliance-removal" className="font-semibold underline">Appliance removal</Link>: fridges, freezers, stoves, washers, dryers</li>
          <li><Link href="/services/mattress-removal" className="font-semibold underline">Mattress removal</Link>: any size, plus box springs and frames</li>
          <li><Link href="/services/hot-tub-removal" className="font-semibold underline">Hot tub removal</Link>: including cutting tubs up and in-ground tubs</li>
          <li><Link href="/services/demolition" className="font-semibold underline">Demolition</Link>: sheds, decks, fences and pergolas</li>
          <li><Link href="/services/construction-debris-removal" className="font-semibold underline">Construction and renovation debris removal</Link>: drywall, lumber, tile, concrete, brick and soil</li>
          <li><Link href="/services/garage-basement-cleanout" className="font-semibold underline">Garage and basement cleanouts</Link></li>
          <li><Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">Estate and hoarder cleanouts</Link></li>
          <li>Carpet removal, storage unit and office cleanouts</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Toronto neighbourhoods we serve</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Downtown and the waterfront:</strong> the Entertainment District, CityPlace, Harbourfront, Liberty Village, Yorkville, the Annex, Kensington Market, Cabbagetown, St. Lawrence and the Distillery District.</li>
          <li><strong>Midtown:</strong> Yonge and Eglinton, Davisville, Leaside, Forest Hill.</li>
          <li><strong>West end:</strong> Parkdale, Roncesvalles, Bloor West Village, High Park, the Junction and Humber Bay Shores.</li>
          <li><strong>East end:</strong> Riverdale, Leslieville, the Danforth, the Beaches and East York.</li>
          <li><strong>North York:</strong> Willowdale, Don Mills and Yonge and Sheppard. See <Link href="/service-areas/north-york" className="font-semibold underline">junk removal in North York</Link>.</li>
          <li><strong>Etobicoke:</strong> Mimico, Islington and Rexdale. See <Link href="/service-areas/etobicoke" className="font-semibold underline">junk removal in Etobicoke</Link>.</li>
          <li><strong>Scarborough:</strong> Agincourt, the Bluffs and West Hill. See <Link href="/service-areas/scarborough" className="font-semibold underline">junk removal in Scarborough</Link>.</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Condo and apartment junk removal</h2>
        <p className="my-4">In a Toronto condo, the elevator is usually the hard part. Reserve the service or freight elevator with your concierge or property manager, ask which hours are allowed for moves, and tell us the booked window. Many downtown buildings use a loading dock with a set time slot, and older streets can have permit parking and narrow laneways, so tell us where a truck can stop. If your board asks for proof of insurance, we are $2M insured and can provide a certificate of insurance for your condo.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Same-day junk removal in Toronto</h2>
        <p className="my-4">We offer same-day service anywhere within 100 km of Toronto, and next-day when that&apos;s easier for your building. Call or text <PhoneLink className="font-bold underline underline-offset-2" /> in the morning with photos. We take calls and texts from 8am to 10pm, 7 days a week. Same-day jobs in condos depend on the elevator booking.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Toronto&apos;s bulky-item rules</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Houses with City collection:</strong> the City picks up oversized items such as furniture, mattresses, box springs and appliances beside your garbage bin on garbage day. No appointment or tag is needed, and appliance doors must be removed. Source: <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto, Oversized and Metal Items</a>.</li>
          <li><strong>Condos and apartments:</strong> buildings with private waste collection aren&apos;t eligible for City oversized-item pickup.</li>
          <li><strong>Renovation waste:</strong> drywall, lumber, cabinets and tile aren&apos;t on the oversized list. The City directs residents to a Drop-Off Depot or a private company. See <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>.</li>
        </ul>
        <p className="my-4">City pickup works if you live in a house, can carry the item to the curb and can wait for the day. We&apos;re easier when it&apos;s in a basement or upstairs, you&apos;re in a condo, or you have a move-out deadline.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where your junk goes</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Donated:</strong> usable furniture, household goods, clothing and working electronics.</li>
          <li><strong>Recycled:</strong> appliances, electronics, scrap metal and mattresses where recyclers are available.</li>
          <li><strong>Disposed of properly:</strong> what can&apos;t be donated or recycled goes to licensed facilities.</li>
        </ul>
        <p className="my-4">Read more in <Link href="/blog/what-happens-to-your-junk" className="font-semibold underline">what happens to your junk</Link>. We can&apos;t take hazardous waste (paint, solvents, chemicals, pesticides), propane tanks, asbestos-containing materials, or medical waste.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How booking works</h2>
        <ol className="list-decimal pl-5 space-y-2 my-4">
          <li><strong>Send photos.</strong> Text <PhoneLink className="font-bold underline underline-offset-2" />, email <EmailLink className="font-bold underline underline-offset-2" /> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. Mention your floor, stairs, elevator and building rules.</li>
          <li><strong>Get a free quote.</strong> We quote before any work starts.</li>
          <li><strong>Pick a time.</strong> Same-day or next-day, depending on the schedule.</li>
          <li><strong>We carry it out.</strong> We accept cash, credit, debit and e-transfer.</li>
        </ol>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Why Toronto customers call DuraJunk</h2>
        <p className="my-4">We&apos;ve been removing junk since 2017. We&apos;re licensed and $2M insured, and we can provide certificates of insurance for condos. We&apos;re based in Brampton and work across the GTA every day. See real work on our <Link href="/jobs" className="font-semibold underline">jobs page</Link>, including a <Link href="/jobs/backyard-cleanout-toronto" className="font-semibold underline">backyard cleanout in Toronto</Link>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} faqHeading="Questions about junk removal in Toronto" />
    </main>
  )
}
