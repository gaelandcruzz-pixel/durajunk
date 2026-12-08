import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: "Junk Removal Toronto \\",
  description:
    "Junk removal across Toronto, from downtown condos to Scarborough homes. Text photos for a free quote. Call (905) 782-6332.",
  alternates: { canonical: '/service-areas/toronto' },
}

const faqs = [
  {
    "q": "How much does junk removal cost in Toronto?",
    "a": "We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Pricing is based on volume, meaning how much space your items take up in our truck. We accept cash, credit, debit and e-transfer."
  },
  {
    "q": "Do you remove junk from Toronto condos?",
    "a": "Yes. We remove furniture, appliances and household junk from condos and apartments across Toronto. If your building requires a service elevator or loading dock booking, reserve it first and tell us the window so we can plan around it. If your building asks for proof of insurance, we can provide a certificate of insurance."
  },
  {
    "q": "Does the City of Toronto pick up furniture and mattresses?",
    "a": "For houses with City curbside collection, yes. The City picks up oversized items such as furniture, mattresses and appliances set out beside your garbage bin on garbage day. Condo and apartment buildings that use private collection aren't eligible. Details: [toronto.ca – Oversized & Metal Items](https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/)."
  },
  {
    "q": "Do you offer same-day junk removal in Toronto?",
    "a": "Yes. We offer same-day and next-day pickup anywhere within 100 km of Toronto. Call or text (905) 782-6332 in the morning and we can often be there the same day. For condos, check your building's elevator availability first."
  },
  {
    "q": "What items can't you take?",
    "a": "We can't take hazardous waste such as paint, solvents, chemicals and pesticides, propane tanks or compressed gas cylinders, asbestos-containing materials, or medical and biological waste."
  },
  {
    "q": "Do you donate or recycle items?",
    "a": "Yes. We donate and recycle salvageable items, including usable furniture, appliances, electronics and scrap metal."
  },
  {
    "q": "Do you offer emergency junk removal appointments?",
    "a": "Emergency appointments have an extra fee, disclosed after an in-person inspection."
  }
]

export default function TorontoPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/toronto#service',
        name: "Junk Removal in Toronto for Condos, Houses and Cleanouts",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/toronto',
        description: "Junk removal across Toronto, from downtown condos to Scarborough homes. Text photos for a free quote. Call (905) 782-6332.",
        area: { '@type': 'City', name: "Toronto for Condos, Houses and Cleanouts" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Toronto for Condos, Houses and Cleanouts", url: 'https://durajunk.ca/service-areas/toronto' },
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
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Need a couch carried out of a downtown condo, a fridge hauled up from a basement, or a whole house cleared before it goes on the market? DuraJunk removes junk across Toronto, from the waterfront towers to Scarborough, North York and Etobicoke. Text us photos and we'll send you a clear quote before any work starts. We handle the lifting, loading and hauling, and donate or recycle salvageable items.</p>
          <p className="my-4"><strong>Call or text (905) 782-6332</strong> · <strong>Email [info@durajunk.ca](mailto:info@durajunk.ca)</strong> · Open 8am–10pm, 7 days a week</p>
          <p className="my-4"><a href="tel:9057826332" className="underline">Call (905) 782-6332</a> · <Link href="/contact" className="font-semibold underline">Get a Free Quote</Link></p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Toronto Junk Removal Services</h2>
          <p className="my-4">We clear Toronto homes of every kind, from high-rise condos and walk-ups to semis and older houses with narrow basement stairs:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><Link href="/services/furniture-removal" className="font-semibold underline">Furniture removal</Link>: sofas, sectionals, dressers and dining sets.</li><li><Link href="/services/appliance-removal" className="font-semibold underline">Appliance removal</Link>: fridges, freezers, stoves, washers, dryers and dishwashers.</li><li><Link href="/services/mattress-removal" className="font-semibold underline">Mattress removal</Link>: single mattresses up to king, plus box springs and bed frames.</li><li><Link href="/services/hot-tub-removal" className="font-semibold underline">Hot tub removal</Link>: backyard hot tubs, covers and steps, including cutting tubs up and in-ground tubs.</li><li><Link href="/services/demolition" className="font-semibold underline">Demolition</Link>: sheds, decks, fences and pergolas taken down and hauled away.</li><li><Link href="/services/construction-debris-removal" className="font-semibold underline">Construction and renovation debris removal</Link>: drywall, lumber, tile, old flooring, cabinets and fixtures.</li><li><Link href="/services/garage-basement-cleanout" className="font-semibold underline">Garage and basement cleanouts</Link>: stored junk cleared in one visit.</li><li><Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">Estate and hoarder cleanouts</Link>: respectful, discreet whole-home cleanouts.</li><li>Carpet removal: rip-up and haul-away for any room.</li><li>Storage unit and office cleanouts.</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Toronto Neighbourhoods We Serve</h2>
          <p className="my-4">We work across the City of Toronto, including:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Downtown and midtown:</strong> the Entertainment District, CityPlace, Harbourfront, Liberty Village, Yorkville, the Annex, Kensington Market, Cabbagetown and Yonge–Eglinton.</li><li><strong>West end:</strong> Parkdale, Roncesvalles, Bloor West Village, High Park and the Junction.</li><li><strong>East end:</strong> Riverdale, Leslieville, the Danforth, the Beaches and East York.</li><li><strong>North York:</strong> including Willowdale and Don Mills.</li><li><strong>Etobicoke:</strong> including Mimico and Rexdale.</li><li><strong>Scarborough:</strong> including Agincourt.</li></ul>
          <p className="my-4">North York and Etobicoke also have their own pages: <Link href="/service-areas/north-york" className="font-semibold underline">junk removal in North York</Link> and <Link href="/service-areas/etobicoke" className="font-semibold underline">junk removal in Etobicoke</Link>.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Condo and Apartment Junk Removal in Toronto</h2>
          <p className="my-4">In a Toronto condo, the elevator is often the hard part. Most buildings set their own rules for moving large items, so a little planning keeps pickup day simple.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Book the service elevator</h3>
          <p className="my-4">Most condo buildings ask residents to reserve the service or freight elevator through the concierge or property manager before a removal. Ask how much notice they need and which hours are allowed for moves, then tell us the booked window.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Loading docks and parking</h3>
          <p className="my-4">Many downtown buildings move large items through a loading dock with a set time slot, and older streets may have permit-only parking or narrow laneways. Let us know where a truck can stop.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Insurance for your building</h3>
          <p className="my-4">Some condo boards and property managers ask for proof of insurance before a contractor uses the elevator or loading dock. DuraJunk is $2M insured, and we can provide a certificate of insurance for your condo building.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Toronto's Bulky-Item and Waste Rules</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Houses with City curbside collection:</strong> The City picks up oversized items such as furniture, mattresses, box springs and appliances set out beside your garbage bin on your garbage collection day. No appointment or garbage tag is needed, and appliance doors must be removed first. Source: <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Oversized &amp; Metal Items</a>.</li><li><strong>Condos and apartments:</strong> Buildings that use private waste collection instead of City collection aren't eligible for City pickup of oversized items such as appliances and furniture. Source: <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/apartments-condos-co-ops/opt-in-or-out-of-city-collection-services/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Opt In or Out of City Collection Services</a>.</li><li><strong>Renovation waste:</strong> The City's oversized list doesn't cover construction and renovation material such as drywall, lumber, cabinets and tile. The City directs residents to a Drop-Off Depot or a private company. Source: <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Oversized &amp; Metal Items</a>.</li></ul>
          <p className="my-4">City pickup works well if you live in a house, can get the item to the curb and can wait for collection day. DuraJunk is easier when the item is in a condo, basement or upper floor, your building doesn't get City collection, or you have a move-out deadline.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What We Take and Where It Goes</h2>
          <p className="my-4">Not everything goes to landfill. As we load, we separate clean, usable items from broken or worn-out ones:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Donation:</strong> We donate salvageable items, such as usable furniture, household goods, clothing and working electronics.</li><li><strong>Recycling:</strong> Appliances are sent to licensed appliance recyclers. Electronics are recycled through Ontario's electronic stewardship program, and scrap metal goes to metal recyclers. Mattresses are processed through mattress recyclers when available.</li><li><strong>Disposal:</strong> What can't be donated or recycled goes to licensed disposal facilities.</li></ul>
          <p className="my-4">Read more about <Link href="/blog/what-happens-to-your-junk" className="font-semibold underline">what happens to your junk</Link>.</p>
          <p className="my-4"><strong>Items we can't take:</strong> hazardous waste (paint, solvents, chemicals, pesticides), propane tanks and compressed gas cylinders, asbestos-containing materials, and medical or biological waste. Toronto residents can drop off household hazardous waste at a City Drop-Off Depot.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How Booking Works</h2>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li><strong>Send photos.</strong> Text photos of what needs to go to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>, or use our <Link href="/contact" className="font-semibold underline">quote form</Link>. Mention your floor, any stairs or elevators, and your building's rules if you're in a condo.</li><li><strong>Get a quote.</strong> We give you a quote before any work starts.</li><li><strong>Pick a time.</strong> Same-day and next-day pickup are available, depending on our schedule. In condos, the elevator booking usually sets the date.</li><li><strong>We remove it.</strong> Our two-person crew carries everything out, loads the truck and takes it away. You don't have to lift a thing.</li></ol>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Why Toronto Customers Choose DuraJunk</h2>
          <p className="my-4">DuraJunk has been removing junk since 2017. We're $2M insured, give you a clear quote before any work starts, and send a two-person crew for the heavy lifting. See real work on our <Link href="/jobs" className="font-semibold underline">jobs page</Link>, including a <Link href="/jobs/backyard-cleanout-toronto" className="font-semibold underline">backyard junk cleanout in Toronto</Link>.</p>
          <p className="my-4">Text photos of what needs to go for a free quote. Call or text <strong>(905) 782-6332</strong>, email <strong>[info@durajunk.ca](mailto:info@durajunk.ca)</strong>, or <Link href="/contact" className="font-semibold underline">request a quote online</Link>. Open 8am–10pm, 7 days a week.</p>
          <p className="my-4"><strong>Nearby GTA service areas:</strong> <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link> · <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link> · <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link> · <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> · <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link></p>
          <p className="my-4">Our service area runs from Hamilton to Ajax and north to Barrie: we serve communities within 100 km of Toronto.</p>
          <p className="my-4">Hazardous waste is handled with licensed disposal partners.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
