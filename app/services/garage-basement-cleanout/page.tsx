import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, CityLinks, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: 'Garage & Basement Cleanouts Toronto & GTA | DuraJunk' },
  description:
    'Reclaim your garage or basement. DuraJunk clears years of stored junk across Toronto & the GTA and hauls it away. Text photos for an upfront price.',
  alternates: { canonical: '/services/garage-basement-cleanout' },
}

const faqs = [
  {
    q: 'How much does a garage or basement cleanout cost?',
    a: 'Pricing is based on volume, meaning how much space your items take up in our truck. Call or text for a quote. Text us photos and we will send a clear price. The final price is confirmed on-site. Emergency appointments have an extra fee, disclosed after an in-person inspection.',
  },
  {
    q: 'Do you carry items up from the basement?',
    a: 'Yes. Our two-person crew carries items out from basements, including up the stairs. Let us know about stairs and access when you send photos.',
  },
  {
    q: 'Can you remove old tires or concrete?',
    a: 'Tell us about tires, broken concrete or patio stones when you text photos. We will say whether they can come on the load and confirm the price before we start. We do not publish a separate fee.',
  },
  {
    q: 'What items can you not take from a garage?',
    a: 'Hazardous items are handled with licensed disposal partners. We do not take paint, solvents, chemicals, pesticides, propane tanks, compressed gas, or asbestos in the household load.',
  },
  {
    q: 'Do you sort through what is there?',
    a: 'Yes. We confirm with you what goes and what stays. A keep zone before we arrive makes that quick.',
  },
]

export default function GarageBasementPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/garage-basement-cleanout#service',
        name: 'Garage and Basement Cleanouts',
        serviceType: 'Garage Cleanout',
        url: 'https://durajunk.ca/services/garage-basement-cleanout',
        description: 'Garage and basement cleanouts across Toronto and the GTA, from a single corner to a packed space.',
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Garage and Basement Cleanouts', url: 'https://durajunk.ca/services/garage-basement-cleanout' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Garage and basement cleanouts</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Garage and Basement Cleanouts in Toronto and the GTA</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">Garages and basements collect furniture, boxes, tools and bags of “later.” DuraJunk clears them across Toronto and the GTA, from one corner to a packed space.</p>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What&apos;s included</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Confirming with you what goes and what stays</li>
            <li>Carrying items out of the garage or up from the basement</li>
            <li>Loading, hauling, donating usable items, and leaving the space clear</li>
          </ul>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What we remove</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Old furniture, mattresses, box springs and basement appliances</li>
            <li>Broken shelving, bikes, exercise gear and sporting goods</li>
            <li>Tools, scrap metal, lumber scraps and renovation debris</li>
            <li>Boxes, bags and loose household junk</li>
            <li>Old car parts and accessories</li>
          </ul>
          <p className="mt-3">Tires, broken concrete and patio stones: text photos and we&apos;ll say if they can come on the load. Call or text for a quote. Hazardous items are handled with licensed disposal partners, not mixed into the household load.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">How to prepare</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Do a first pass. If you wouldn&apos;t buy it again, it is probably going.</li>
            <li>Put keepsakes in one keep zone so they aren&apos;t loaded.</li>
            <li>Clear a path to the back of the garage or basement.</li>
            <li>Set paint, solvents, fuel and propane aside. Those are not for the truck.</li>
            <li>Open the garage door before we arrive.</li>
          </ul>
          <p className="mt-3">More in <Link href="/blog/garage-cleanout-tips-brampton" className="font-semibold underline">how to prepare for a garage cleanout</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Toronto houses</h2>
          <p>Older houses often have steep basement stairs or a side door. Detached garages may sit down a laneway. Some condos have a locker instead of a garage. Photos of the stairs, access and parking let us plan the carry.</p>
          <p className="mt-3">See a real job: <Link href="/jobs/backyard-cleanout-toronto" className="font-semibold underline">backyard junk cleanout in Toronto</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Where it goes</h2>
          <p>Usable furniture and working equipment go to local charities when we can donate them. Appliances go to recyclers, electronics through Ontario&apos;s electronic stewardship program, and scrap metal to recyclers. What can&apos;t be donated or recycled is handled with licensed disposal partners. Read <Link href="/blog/what-happens-to-your-junk" className="font-semibold underline">what happens to your junk</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Across the GTA</h2>
          <CityLinks />
          <p className="mt-4">If the yard or side of the garage has a shed, deck, fence or pergola, we do light demolition and haul it away. See <Link href="/services/shed-deck-demolition" className="font-semibold underline">shed, deck, fence and pergola demolition</Link>. Send photos. We don&apos;t handle concrete footings, electrical or gas.</p>
          <p className="mt-4">Related: <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> and <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>.</p>
        </section>
      </article>
      <PageEnd heading="Ready to reclaim the space?" subheading="Text photos for a fast quote. Call or text for a quote. The final price is confirmed on-site." faqs={faqs} />
    </main>
  )
}
