import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: "Appliance Removal Toronto & GTA \\",
  description:
    "Old fridge, freezer, stove or washer? DuraJunk removes appliances across Toronto & the GTA. Text photos for a free quote. Call (905) 782-6332.",
  alternates: { canonical: '/services/appliance-removal' },
}

const faqs = [
  {
    "q": "How much does appliance removal cost?",
    "a": "We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Pricing is based on volume, meaning how much space your items take up in our truck. We accept cash, credit, debit and e-transfer. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Do I need to remove the Freon from my fridge first?",
    "a": "Not if the fridge can be removed intact, since the refrigerant stays sealed until it reaches a licensed appliance recycler. If a fridge has to be cut apart to get it out, the refrigerant must be recovered by a certified technician first."
  },
  {
    "q": "Do I need to disconnect the appliance before you arrive?",
    "a": "For most appliances, yes. Unplug it and disconnect water hoses. Gas appliances should be disconnected by a licensed technician."
  },
  {
    "q": "Can you remove an appliance from a basement?",
    "a": "Yes. Tell us about the stairs and access when you send photos so we can plan the carry."
  },
  {
    "q": "What happens to old appliances?",
    "a": "They go to licensed appliance recyclers, where metals such as steel, copper and aluminum are recovered and refrigerants are captured and processed."
  }
]

export default function ApplianceRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/appliance-removal#service',
        name: "Appliance Removal in Toronto and the GTA",
        serviceType: "Appliance Removal in Toronto and the GTA",
        url: 'https://durajunk.ca/services/appliance-removal',
        description: "Old fridge, freezer, stove or washer? DuraJunk removes appliances across Toronto & the GTA. Text photos for a free quote. Call (905) 782-6332.",
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Services", url: 'https://durajunk.ca/services' },
        { name: "Appliance Removal in Toronto and the GTA", url: 'https://durajunk.ca/services/appliance-removal' },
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
          <p className="my-4">Replacing a fridge, clearing out a basement freezer, or getting a dead washer out of the laundry room? DuraJunk removes old appliances from homes, condos and businesses across Toronto and the GTA. Text us a photo for a free quote, and our two-person crew handles the heavy lifting and hauling.</p>
          <p className="my-4"><strong>Call or text (905) 782-6332</strong> · <strong>Email [info@durajunk.ca](mailto:info@durajunk.ca)</strong> · Open 8am–10pm, 7 days a week</p>
          <p className="my-4"><a href="tel:9057826332" className="underline">Call (905) 782-6332</a> · <Link href="/contact" className="font-semibold underline">Get a Free Quote</Link></p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What's Included in Appliance Removal</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Carrying appliances out from kitchens, laundry rooms, basements, garages and condo units</li><li>Loading and hauling them away</li><li>Taking appliances to licensed appliance recyclers for proper processing</li><li>Adding other items, such as old furniture or boxes, to the same pickup</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Appliances We Remove</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Refrigerators and freezers, including upright and chest freezers</li><li>Stoves and ovens, gas and electric</li><li>Washers and dryers</li><li>Dishwashers</li><li>Microwaves, countertop and over-range</li><li>Electronics</li><li>Window and portable air conditioners</li><li>Water heaters and furnaces</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How Appliance Removal Works</h2>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li><strong>Send photos.</strong> Text a photo of the appliance to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>, or use our <Link href="/contact" className="font-semibold underline">quote form</Link>. Tell us if it's in a basement or on an upper floor.</li><li><strong>Get a quote.</strong> We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</li><li><strong>Pick a time.</strong> We offer same-day and next-day pickup.</li><li><strong>We remove it.</strong> Our two-person crew carries the appliance out, loads it and takes it for recycling.</li></ol>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Before We Arrive: Disconnecting Appliances</h2>
          <p className="my-4">For most appliances, it should be unplugged and disconnected before we arrive:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Fridge or freezer:</strong> Unplug it, empty the contents, and defrost it if possible.</li><li><strong>Washer:</strong> Disconnect the water hoses from the wall. Have a towel ready, since there's usually some water left.</li><li><strong>Electric dryer:</strong> Unplug it from the wall.</li><li><strong>Gas dryer or gas stove:</strong> A licensed technician should disconnect the gas line first.</li><li><strong>Dishwasher:</strong> Turn off the water supply and disconnect the drain hose.</li></ul>
          <p className="my-4">If you're not sure how to disconnect something, let us know when you book.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Fridges, Freezers and Refrigerant (Freon)</h2>
          <p className="my-4">Fridges, freezers and air conditioners contain refrigerant, often called Freon on older units. Refrigerant can't simply be released into the air, so these appliances need to go to a facility that handles it properly rather than a regular dump. Our appliance removal blog explains that appliances are sent to a licensed appliance recycler, where refrigerants are captured and metals are recycled.</p>
          <p className="my-4">In general, a fridge that is removed intact keeps its refrigerant sealed inside until it reaches the recycler. If a fridge has to be cut apart to get it out, for example a basement unit boxed in by a renovation, the refrigerant has to be recovered by a certified technician first.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Tight Spaces: Basement Appliances and Condo Elevators</h2>
          <p className="my-4">Basement appliances and second-floor laundry rooms are common challenges. Older Toronto houses often have steep basement stairs, and condos may require a booked service elevator. Clear the path from the appliance to the door before we arrive, and tell us about stairs or elevators when you send photos.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Toronto's Appliance Pickup Rules</h2>
          <p className="my-4">For houses with City of Toronto curbside collection, the City picks up appliances set out beside the garbage bin on garbage collection day, and the doors must be removed first. Condo and apartment buildings that use private waste collection aren't eligible for City oversized-item pickup. Sources: <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Oversized &amp; Metal Items</a> and <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/apartments-condos-co-ops/opt-in-or-out-of-city-collection-services/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Opt In or Out of City Collection Services</a>.</p>
          <p className="my-4">City pickup works if you can get the appliance to the curb yourself. DuraJunk carries it out from wherever it is, including basements and condo units.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Appliance Removal Across Toronto and the GTA</h2>
          <p className="my-4">We remove appliances across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>. Our service area runs from Hamilton to Ajax and north to Barrie. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Text a photo to <strong>(905) 782-6332</strong>, email <strong>[info@durajunk.ca](mailto:info@durajunk.ca)</strong>, or <Link href="/contact" className="font-semibold underline">request a quote online</Link>. Open 8am–10pm, 7 days a week.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
