import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, PhoneLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

const DESCRIPTION =
  'Old fridge, stove, washer or dryer? We carry appliances out of homes and condos across Toronto and the GTA. Same-day service. Free quote.'

export const metadata: Metadata = {
  title: { absolute: 'Appliance Removal Toronto | Fridge & Stove Pickup | DuraJunk' },
  description: DESCRIPTION,
  alternates: { canonical: '/services/appliance-removal' },
}

const faqs = [
  {
    q: 'How does appliance removal work?',
    a: 'Send us a photo, we give you a free quote before any work starts, and we carry the appliance out, load it and haul it away. Same-day service is available within 100 km of Toronto.',
  },
  {
    q: 'Can you take an old fridge?',
    a: 'Yes. We remove fridges and freezers from kitchens, basements, garages and condos, upright or chest.',
  },
  {
    q: 'Do I need to remove the Freon first?',
    a: "No. Fridges and freezers go to a licensed appliance recycler that recovers the refrigerant. If you only need refrigerant drained from a system, that's work for a certified technician.",
  },
  {
    q: 'Do I have to disconnect the appliance?',
    a: 'For most, yes: unplug it and disconnect water hoses. A licensed technician should disconnect gas lines first.',
  },
  {
    q: 'Does the City of Toronto pick up appliances?',
    a: "For houses with City collection, yes, beside the garbage bin on garbage day, with the doors removed. Condos and apartments with private collection aren't eligible.",
  },
  {
    q: 'Can you remove an appliance from a basement or condo?',
    a: 'Yes. Tell us about stairs and elevator bookings when you send photos.',
  },
]

export default function ApplianceRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/appliance-removal#service',
        name: 'Appliance Removal in Toronto and the GTA',
        serviceType: 'Appliance Removal in Toronto and the GTA',
        url: 'https://durajunk.ca/services/appliance-removal',
        description: DESCRIPTION,
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Appliance Removal in Toronto and the GTA', url: 'https://durajunk.ca/services/appliance-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Service</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Appliance Removal in Toronto and the GTA</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
        <p className="my-4">A dead fridge in the kitchen, a freezer in the basement, a washer that&apos;s been replaced. Appliances are heavy, awkward and hard to dispose of. DuraJunk removes old appliances from homes, condos and businesses across Toronto and the GTA. Text a photo to <PhoneLink className="font-bold underline underline-offset-2" /> for a free quote. We handle the lifting, loading and hauling, and same-day service is available anywhere within 100 km of Toronto.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Appliances we remove</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li>Refrigerators and freezers, upright and chest</li>
          <li>Stoves and ovens, gas and electric</li>
          <li>Washers and dryers</li>
          <li>Dishwashers</li>
          <li>Microwaves</li>
          <li>Window and portable air conditioners</li>
          <li>Water heaters and furnaces</li>
          <li>Small and large electronics</li>
        </ul>
        <p className="my-4">Add a mattress, a couch or a few boxes to the same pickup and it goes in the same truck.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Fridge and freezer removal</h2>
        <p className="my-4">Fridges are the appliance people call us about most. They&apos;re heavy, they leak, and they often have to come out through a tight kitchen, a basement staircase or a condo elevator. Tell us the floor, the stairs and whether there&apos;s an elevator booking, and we&apos;ll plan the carry. If you&apos;re replacing a fridge, we can take the old one the day the new one arrives.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Fridges, freezers and refrigerant</h2>
        <p className="my-4">Fridges, freezers and air conditioners contain refrigerant, often still called Freon. It can&apos;t be vented, so these appliances go to a licensed appliance recycler that recovers it. You don&apos;t need to do anything first. If you only need refrigerant drained from a system, that&apos;s a job for a certified technician. If you want the whole fridge, freezer or A/C unit gone, that&apos;s what we do.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Getting appliances out of basements and condos</h2>
        <p className="my-4">Older Toronto houses often have steep basement stairs, and many condos require a booked service elevator. Clear the path to the door, keep the elevator window handy, and send photos of the route. We carry the appliance out from wherever it is.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Before we arrive</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Fridge or freezer:</strong> unplug it, empty it and, if you can, defrost it.</li>
          <li><strong>Washer:</strong> disconnect the water hoses and keep a towel handy.</li>
          <li><strong>Electric dryer or stove:</strong> unplug it.</li>
          <li><strong>Gas dryer or gas stove:</strong> have a licensed technician disconnect the gas line first.</li>
          <li><strong>Dishwasher:</strong> turn off the water supply and disconnect the drain hose.</li>
        </ul>
        <p className="my-4">Not sure how to disconnect something? Tell us when you book.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Appliance pickup rules in Toronto and nearby cities</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Toronto:</strong> for houses with City curbside collection, the City picks up appliances beside your garbage bin on garbage day, with the doors removed. Condos and apartments with private waste collection aren&apos;t eligible. Source: <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto, Oversized and Metal Items</a>.</li>
          <li><strong>Richmond Hill:</strong> the City collects large appliances free of charge, monthly, by appointment only. See our <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill page</Link>.</li>
          <li><strong>Hamilton:</strong> the City doesn&apos;t collect appliances. Residents can drop them off at a Community Recycling Centre. See our <Link href="/service-areas/hamilton" className="font-semibold underline">Hamilton page</Link>.</li>
          <li><strong>Stouffville:</strong> large kitchen appliances, furnaces and water heaters need a scheduled pickup. See our <Link href="/service-areas/stouffville" className="font-semibold underline">Stouffville page</Link>.</li>
        </ul>
        <p className="my-4">City pickup works when you can get the appliance to the curb and wait for the date. We&apos;re the better option when it&apos;s in a basement, upstairs or in a condo, or you need it gone on a set day.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where old appliances go</h2>
        <p className="my-4">We take appliances to licensed recyclers, where steel, copper and aluminum are recovered and refrigerant is captured. We donate and recycle salvageable items, so a working appliance doesn&apos;t have to be scrapped.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How it works</h2>
        <ol className="list-decimal pl-5 space-y-2 my-4">
          <li><strong>Send a photo.</strong> Text <PhoneLink className="font-bold underline underline-offset-2" />, email <EmailLink className="font-bold underline underline-offset-2" /> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. Mention the floor and any stairs.</li>
          <li><strong>Get a free quote.</strong> We quote before any work starts.</li>
          <li><strong>Pick a time.</strong> Same-day and next-day pickup are available. We&apos;re open 8am to 10pm, 7 days a week.</li>
          <li><strong>We carry it out.</strong> We accept cash, credit, debit and e-transfer.</li>
        </ol>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where we pick up appliances</h2>
        <p className="my-4">We remove appliances across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/scarborough" className="font-semibold underline">Scarborough</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/whitby" className="font-semibold underline">Whitby</Link>, <Link href="/service-areas/hamilton" className="font-semibold underline">Hamilton</Link> and everywhere else within 100 km of Toronto. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} faqHeading="Questions about appliance removal" />
    </main>
  )
}
