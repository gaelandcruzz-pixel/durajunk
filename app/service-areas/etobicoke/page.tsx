import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Etobicoke | Condos & Home Cleanouts | DuraJunk" },
  description:
    "Junk removal in Etobicoke from Humber Bay Shores condos to Rexdale homes. Furniture, appliances and cleanouts. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/etobicoke' },
}

const faqs = [
  {
    "q": "Can I leave a couch or fridge at the curb in Etobicoke?",
    "a": "Yes, if it's placed beside your garbage bin on your garbage collection day with 0.5 metres of space between items. Doors must be removed from refrigerators and other appliances."
  },
  {
    "q": "Do you remove junk from Etobicoke condos like Humber Bay Shores?",
    "a": "Yes. Condo and apartment units are part of our regular work. Please check your building's rules for service elevators and loading docks, and let us know any booked times."
  },
  {
    "q": "Is renovation debris picked up at the curb in Toronto?",
    "a": "No. The City of Toronto doesn't collect construction, demolition and renovation waste such as drywall, lumber and tiles at the curb. We haul renovation debris away."
  },
  {
    "q": "What does junk removal cost in Etobicoke?",
    "a": "We price by how much room your items take up in the truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Do you offer same-day junk removal in Etobicoke?",
    "a": "Yes. We offer same-day and next-day junk removal across Etobicoke."
  }
]

export default function EtobicokePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/etobicoke#service',
        name: "Junk Removal in Etobicoke",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/etobicoke',
        description: "Junk removal in Etobicoke from Humber Bay Shores condos to Rexdale homes. Furniture, appliances and cleanouts. Call or text for a free quote.",
        area: { '@type': 'City', name: "Etobicoke" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Etobicoke", url: 'https://durajunk.ca/service-areas/etobicoke' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">etobicoke</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Etobicoke</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Etobicoke runs from the condo towers of Humber Bay Shores on the lakeshore up to the houses and industrial areas of Rexdale in the north, and DuraJunk serves all of it. We remove furniture, appliances, garage junk, renovation debris and more, with same-day and next-day junk removal across Etobicoke. Send photos by text to (905) 782-6332 and we'll give you free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Etobicoke neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Humber Bay Shores</strong>, the lakeside condo district near the Humber River mouth</li><li><strong>Mimico, New Toronto and Long Branch</strong>, lakeshore communities with a mix of older houses, low-rise apartments and condos</li><li><strong>Alderwood</strong>, west of the lakeshore communities, mostly houses</li><li><strong>The Kingsway and Islington</strong>, established areas with older detached homes and a cluster of condos around Islington and Kipling</li><li><strong>Markland Wood</strong>, a planned west-end neighbourhood near the Mississauga border</li><li><strong>Rexdale and Etobicoke North</strong>, with post-war houses, townhouses and apartment buildings</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Lakeshore condos, older houses and everything between</h3>
          <p className="my-4"><strong>Condo towers in Humber Bay Shores and Mimico.</strong> In a condo, removal usually involves a service elevator, a loading dock and building rules about when large items can be moved. Many buildings also need to know in advance if an outside company is coming. Check with your concierge or property management before pickup, and tell us about any booked elevator times.</p>
          <p className="my-4"><strong>Older detached homes in The Kingsway, Islington and the lakeshore villages.</strong> These homes often have basements, and some have older, narrower staircases. Furniture that's been in a basement rec room for years can be awkward to get up and out. Our two-person crew handles the heavy lifting.</p>
          <p className="my-4"><strong>Post-war houses in Rexdale and Etobicoke North.</strong> Garages and backyards here can fill with stored items, old tools and yard junk. We've filmed a <Link href="/jobs/backyard-cleanout-toronto" className="font-semibold underline">backyard junk cleanout in Toronto</Link> where the crew sorted through a pile of bins, tarps, tools and scrap wood against the fence and hauled away what the homeowner didn't want.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Toronto's oversized item rules in Etobicoke</h3>
          <p className="my-4">Etobicoke follows City of Toronto waste rules. For houses, the City collects oversized items such as furniture, mattresses and appliances when they're placed beside the garbage bin on garbage collection day, with appliance doors removed (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Oversized &amp; Metal Items</a>). Every house and multi-residential unit pays a 2026 annual a fee for oversized and metal item collection, used or not (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/apartments-condos-co-ops/fees-set-out-bins-for-buildings/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Fees, Set Out &amp; Bins for Buildings</a>).</p>
          <p className="my-4">A few details trip people up. Mattresses or furniture infested with bed bugs must be completely wrapped in plastic before set-out, and renovation waste such as drywall, lumber, tiles, cabinets and fencing isn't collected at the curb (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Oversized &amp; Metal Items</a>). Residents of apartment and condo buildings should check with their property manager or superintendent about where waste goes in their building (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/waste-wizard/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Waste Wizard</a>).</p>
          <p className="my-4">City pickup only starts once the item is at the curb. If the item is in a basement, on an upper floor or in a condo unit, getting it outside is the job we take care of.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Etobicoke</h3>
          <p className="my-4">Whether it's a single piece from a Humber Bay condo or a full house in Rexdale, we can help. For individual items, see our pages on <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>. For bigger jobs, we handle <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> and <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, plus <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link>, <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas, yard cleanouts, carpet removal and storage unit cleanouts.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing, hours and booking</h3>
          <p className="my-4">Your price is based on volume, meaning how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">Text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. We'll get back to you with a price and the pickup times we have open. We're available 8am–10pm, 7 days a week, and DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Etobicoke borders <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link> to the west and is part of <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, with <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link> to the northeast. We also serve <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link>. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Got junk in Etobicoke?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
