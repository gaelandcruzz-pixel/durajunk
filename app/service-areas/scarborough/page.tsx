import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Scarborough | Houses & Condos | DuraJunk" },
  description:
    "Junk removal across Scarborough, from Agincourt to West Hill. Furniture, appliances, mattresses and cleanouts. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/scarborough' },
}

const faqs = [
  {
    "q": "Does the City of Toronto pick up furniture and appliances in Scarborough?",
    "a": "Yes. Toronto picks up oversized items, including furniture, mattresses and appliances, set out beside your garbage bin on your garbage collection day. Appliance doors must be removed."
  },
  {
    "q": "Is Toronto's oversized item pickup free?",
    "a": "There's no separate charge per pickup, but an annual fee is charged to each house and multi-residential unit whether or not the service is used. In 2026 it's a fee per unit."
  },
  {
    "q": "Can I put renovation debris out for pickup in Scarborough?",
    "a": "No. Toronto doesn't collect construction, demolition and renovation waste like drywall, lumber and tiles at the curb. We remove renovation debris from your property."
  },
  {
    "q": "Do you remove junk from Scarborough apartment buildings?",
    "a": "Yes. We remove junk from apartments and condos. Check with your building about elevator bookings and loading area access before pickup day."
  },
  {
    "q": "How is junk removal priced in Scarborough?",
    "a": "By volume, based on how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  }
]

export default function ScarboroughPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/scarborough#service',
        name: "Junk Removal in Scarborough",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/scarborough',
        description: "Junk removal across Scarborough, from Agincourt to West Hill. Furniture, appliances, mattresses and cleanouts. Call or text for a free quote.",
        area: { '@type': 'City', name: "Scarborough" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Scarborough", url: 'https://durajunk.ca/service-areas/scarborough' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">scarborough</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Scarborough</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Scarborough is one of Toronto's largest districts, stretching from Victoria Park Avenue east to the Rouge Valley. We remove junk from Scarborough houses, bungalows, townhouses and apartment buildings: old furniture, appliances, mattresses, basement clutter, estate contents and renovation debris. Same-day and next-day junk removal is available. To get a price, text photos to (905) 782-6332.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Scarborough neighbourhoods</h3>
          <p className="my-4">We serve Scarborough neighbourhoods including:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Agincourt</strong>, in the northwest, with post-war bungalows and newer infill</li><li><strong>Malvern</strong>, in the northeast</li><li><strong>Wexford</strong>, west Scarborough near Victoria Park</li><li><strong>Bendale</strong>, central Scarborough around the Scarborough Town Centre area</li><li><strong>Guildwood</strong>, near the lake, known for its detached homes</li><li><strong>West Hill and Highland Creek</strong>, in east Scarborough</li><li><strong>West Rouge</strong>, at the eastern edge near the Rouge Valley</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Housing types and what they mean for removal</h3>
          <p className="my-4"><strong>Post-war bungalows and split-levels.</strong> Much of Scarborough was built in the decades after the Second World War. Many of these homes have basements used for storage and detached or attached garages. Basement cleanouts mean carrying items up stairs, and older staircases can be narrow, so a clear path helps the crew work safely.</p>
          <p className="my-4"><strong>Apartment towers.</strong> Scarborough has many high-rise apartment buildings, especially around major intersections and transit lines. In buildings, the challenge is getting bulky items from the unit to the loading area. Ask your property manager or superintendent where large items can be placed and whether you need to book an elevator.</p>
          <p className="my-4"><strong>Townhouse complexes.</strong> Townhouse rows often have shared driveways and limited parking for trucks. Let us know if access is tight so we can plan where to park.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Toronto's oversized item collection rules</h3>
          <p className="my-4">Scarborough is part of the City of Toronto, so Toronto's waste rules apply:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Oversized items</strong> such as furniture, mattresses, box springs and appliances are picked up when set out beside your garbage bin on your garbage collection day. Leave 0.5 metres of space between items. <strong>Remove doors from refrigerators, ovens and other appliances.</strong> (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Oversized &amp; Metal Items</a>)</li><li><strong>There's an annual fee</strong> for this service, charged to each house and multi-residential unit whether or not it's used. For 2026 the rate is a fee per unit per year. (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/apartments-condos-co-ops/fees-set-out-bins-for-buildings/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Fees, Set Out &amp; Bins for Buildings</a>)</li><li><strong>Carpets and underpads</strong> must be rolled, cut and tied into bundles no longer than four feet and no heavier than 20 kg. (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Oversized &amp; Metal Items</a>)</li><li><strong>Construction, demolition and renovation waste</strong>, such as drywall, lumber, tiles, cabinets, doors and fencing, isn't part of curbside oversized pickup. The City tells residents to take it to a Drop-Off Depot or hire a private company. (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Oversized &amp; Metal Items</a>)</li><li><strong>Set-out times:</strong> in daytime collection areas, items go out before 7 a.m. and no earlier than 8 p.m. the night before. (<a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/set-out-tips/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto: Proper Waste Set Out</a>)</li></ul>
          <p className="my-4">Unlike some GTA cities, Toronto does collect appliances at the curb on garbage day. The difference with hiring us is that we take the item from wherever it is inside your home, including basements and upper floors, and we don't leave it sitting at the curb.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Scarborough</h3>
          <p className="my-4">Scarborough customers can book us for single items or whole-property cleanouts. Our service pages explain <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link>, <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>, <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> in more detail. Yard cleanouts, carpet removal and storage unit cleanouts are also available.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">We charge by volume, meaning how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use the <Link href="/contact" className="font-semibold underline">online quote form</Link>. You can call or text us between 8am and 10pm, seven days a week. Same-day service is available in Scarborough, and DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Scarborough borders <Link href="/service-areas/markham" className="font-semibold underline">Markham</Link> to the north and <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link> to the west. We also serve <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill</Link> and <Link href="/service-areas/pickering" className="font-semibold underline">Pickering</Link>, just east across the Rouge Valley. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Need junk hauled away in Scarborough?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
