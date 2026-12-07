import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, CityLinks, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: 'Appliance Removal Toronto & GTA | Fridge Pickup | DuraJunk' },
  description:
    'Old fridge, freezer, stove or washer? DuraJunk removes appliances across Toronto & the GTA. Text photos for an upfront price. Call 905-782-6332.',
  alternates: { canonical: '/services/appliance-removal' },
}

const faqs = [
  {
    q: 'How much does appliance removal cost?',
    a: 'Pricing is based on volume, meaning how much space your items take up in our truck. Call or text for a quote. Text us photos for an upfront price. The final price is confirmed on-site. Emergency appointments have an extra fee, disclosed after an in-person inspection.',
  },
  {
    q: 'Do I need to remove the refrigerant from my fridge first?',
    a: 'Not if the fridge can be removed intact. The refrigerant stays sealed until it reaches an appliance recycler. If a fridge has to be cut apart to get it out, the refrigerant has to be recovered by a certified technician first. Call or text and we will tell you what that job needs.',
  },
  {
    q: 'Do I need to disconnect the appliance before you arrive?',
    a: 'For most appliances, yes. Unplug it and disconnect water hoses. Gas appliances should be disconnected by a licensed technician before we arrive.',
  },
  {
    q: 'Can you remove an appliance from a basement?',
    a: 'Yes. Tell us about the stairs and access when you send photos so we can plan the carry.',
  },
  {
    q: 'What happens to old appliances?',
    a: 'They go to appliance recyclers, where metals are recovered and refrigerants are captured and processed.',
  },
]

export default function ApplianceRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/appliance-removal#service',
        name: 'Appliance Removal',
        serviceType: 'Appliance Removal',
        url: 'https://durajunk.ca/services/appliance-removal',
        description: 'Fridge, freezer, stove, washer and dryer removal across Toronto and the GTA.',
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Appliance Removal', url: 'https://durajunk.ca/services/appliance-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Appliance removal</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Appliance Removal in Toronto and the GTA</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Replacing a fridge, clearing a basement freezer, or getting a dead washer out of the laundry room? DuraJunk removes old appliances from homes, condos and businesses across Toronto and the GTA.
          </p>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What&apos;s included</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Carrying appliances out of kitchens, laundry rooms, basements, garages and condos</li>
            <li>Loading and hauling them away for recycling</li>
            <li>Adding other items, such as furniture or boxes, to the same pickup</li>
          </ul>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Appliances we remove</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Refrigerators and freezers, including upright and chest freezers</li>
            <li>Stoves and ovens, gas and electric</li>
            <li>Washers, dryers and dishwashers</li>
            <li>Microwaves, countertop and over-range</li>
            <li>Window and portable air conditioners</li>
          </ul>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Before we arrive</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Fridge or freezer: unplug it, empty it, and defrost it if you can.</li>
            <li>Washer: disconnect the water hoses. Have a towel ready.</li>
            <li>Electric dryer: unplug it.</li>
            <li>Gas dryer or gas stove: a licensed technician should disconnect the gas line first.</li>
            <li>Dishwasher: turn off the water and disconnect the drain hose.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Fridges and refrigerant</h2>
          <p>Fridges, freezers and air conditioners contain refrigerant. It can&apos;t be released into the air, so these appliances go to a recycler that captures it. A fridge removed intact keeps the refrigerant sealed until then. If a unit has to be cut apart to get it out, a certified technician has to recover the refrigerant first. Call or text and we&apos;ll tell you how that affects the visit. More detail is in our <Link href="/blog/appliance-removal-brampton" className="font-semibold underline">appliance removal guide</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Toronto rules</h2>
          <p>Houses with City collection can set appliances beside the bin on garbage day, with the doors removed first. Condos on private collection aren&apos;t eligible. We carry the appliance out from the room it&apos;s in.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Across the GTA</h2>
          <CityLinks />
          <p className="mt-4">Related: <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link> and <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>.</p>
        </section>
      </article>
      <PageEnd heading="Need an appliance removed?" subheading="Text a photo for a fast quote. Call or text for a quote. The final price is confirmed on-site." faqs={faqs} />
    </main>
  )
}
