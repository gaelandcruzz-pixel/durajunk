import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: "Junk Removal North York | Condo & Home Cleanouts",
  description:
    "North York junk removal for Willowdale condos, Don Mills homes and more. Furniture, appliances and cleanouts. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/north-york' },
}

const faqs = [
  {
    "q": "Does Toronto pick up bulky furniture in North York?",
    "a": "Yes. The City of Toronto picks up oversized items such as furniture, mattresses and appliances set out beside your garbage bin on your garbage collection day."
  },
  {
    "q": "What happens to bulky items after a snowstorm?",
    "a": "Toronto asks residents not to place items on or behind snowbanks, and to hold on to oversized items until the next collection date if there's a snowstorm."
  },
  {
    "q": "Can you remove furniture from a North York condo?",
    "a": "Yes. We remove junk from condos and apartments, collecting items directly from your unit. Check your building's rules for service elevator bookings first."
  },
  {
    "q": "How much does junk removal cost in North York?",
    "a": "It's priced by volume, based on how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Do you offer same-day junk removal in North York?",
    "a": "Yes. We offer same-day and next-day junk removal across North York."
  }
]

export default function NorthYorkPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/north-york#service',
        name: "Junk Removal in North York",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/north-york',
        description: "North York junk removal for Willowdale condos, Don Mills homes and more. Furniture, appliances and cleanouts. Call or text for a free quote.",
        area: { '@type': 'City', name: "North York" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in North York", url: 'https://durajunk.ca/service-areas/north-york' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">north york</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in North York</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">North York has some of the GTA's densest condo living along Yonge Street, alongside quiet streets of detached homes in areas like York Mills and Don Mills. DuraJunk serves all of North York, removing furniture, appliances, garage junk, renovation debris and more, with same-day and next-day junk removal available. A customer review on our homepage describes a same-day pickup of an old fridge and washer in North York. Text photos to (905) 782-6332 for free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">North York neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Willowdale</strong>, the main high-rise condo corridor along Yonge, with towers near Sheppard, North York Centre and Finch</li><li><strong>Newtonbrook</strong>, with condos near Yonge and Finch plus houses further from Yonge</li><li><strong>Bayview Village</strong>, around Bayview and Sheppard, with condos and houses</li><li><strong>Don Mills</strong>, mainly houses and townhouses, with some condos</li><li><strong>York Mills and Bathurst Manor</strong>, mostly detached-home neighbourhoods</li><li><strong>Downsview</strong>, with newer townhomes and some condos</li><li><strong>Flemingdon Park</strong>, largely condo towers near the Eglinton Crosstown</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Condo move-outs and detached-home cleanouts</h3>
          <p className="my-4"><strong>High-rise condos in Willowdale and Flemingdon Park.</strong> Condo junk removal is often tied to a move. People moving into a smaller unit, or out of a rental, often have furniture that won't fit or isn't worth moving. Because condos have shared elevators and loading areas, timing matters. Many buildings ask residents to book the service elevator, so arrange that with your property management and share the time slot with us.</p>
          <p className="my-4"><strong>Detached homes in York Mills, Don Mills and Bathurst Manor.</strong> These neighbourhoods have many older houses with basements and garages. Common jobs include clearing a basement of stored furniture, removing old carpet to uncover hardwood, and hauling away debris after a renovation.</p>
          <p className="my-4"><strong>Townhomes in Downsview.</strong> Newer townhomes can have tight staircases and small garages. Stacked furniture and boxes on upper floors take more carrying, so let us know which floor items are on when you send photos.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Toronto's oversized item rules in North York</h3>
          <p className="my-4">Because North York is part of the City of Toronto, Toronto's oversized item rules apply here. Houses can put furniture, mattresses, appliances and storage sheds beside the garbage bin on garbage day, keeping 0.5 metres between items and removing appliance doors first (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Oversized &amp; Metal Items</a>). The service is paid for through an annual a fee per unit in 2026, charged to every house and multi-residential unit whether or not it's used (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/apartments-condos-co-ops/fees-set-out-bins-for-buildings/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Fees, Set Out &amp; Bins for Buildings</a>).</p>
          <p className="my-4">Winter is the catch for curbside pickup. The City says never to put items on or behind snowbanks, and to hold oversized items until the next collection after a snowstorm (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/set-out-tips/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Proper Waste Set Out</a>). Renovation waste like drywall, lumber, tiles and cabinets isn't part of curbside pickup at all; it goes to a Drop-Off Depot or a private company (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Oversized &amp; Metal Items</a>).</p>
          <p className="my-4">For condo residents, the curb isn't always an option, because buildings use their own waste rooms and loading areas. We collect items directly from your unit.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in North York</h3>
          <p className="my-4">Our North York work includes condo move-outs and detached-home cleanouts alike. See <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link> for single-item pickups. For larger jobs, we offer <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> and <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, as well as <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas. Old carpet, storage units and office furniture are also on our list.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">Pricing depends on volume, meaning how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">Send photos by text to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use our <Link href="/contact" className="font-semibold underline">quote form</Link>. We're open 8am–10pm every day, weekends included. DuraJunk is $2M insured, and we donate and recycle salvageable items.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">North York is bordered by <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link> and <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill</Link> to the north, <Link href="/service-areas/scarborough" className="font-semibold underline">Scarborough</Link> to the east and <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link> to the west, and it's part of <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Need junk removed in North York?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
