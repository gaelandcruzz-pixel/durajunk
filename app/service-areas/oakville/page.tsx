import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: "Junk Removal Oakville | Cleanouts & Renovation Debris",
  description:
    "Oakville junk removal for furniture, appliances, estate cleanouts and renovation debris. Call or text (905) 782-6332 for a free quote.",
  alternates: { canonical: '/service-areas/oakville' },
}

const faqs = [
  {
    "q": "How many bulk items does Halton Region collect in Oakville?",
    "a": "Halton collects bulk waste once every other week with your garbage, up to 3 items per collection. Additional items will not be collected."
  },
  {
    "q": "How long does an appliance pickup take in Oakville?",
    "a": "Halton's metal and appliance collection is by appointment only, and collection may take 2–3 weeks from the date of the request. If you need an appliance gone sooner, we offer same-day and next-day junk removal."
  },
  {
    "q": "Can renovation debris go out with bulk pickup in Oakville?",
    "a": "No. Halton lists building and demolition debris as not accepted in bulk waste collection."
  },
  {
    "q": "Do mattresses need to be wrapped for Halton bulk pickup?",
    "a": "Yes. Halton requires mattresses and box springs set out for bulk collection to be wrapped in plastic."
  },
  {
    "q": "What does junk removal cost in Oakville?",
    "a": "Cost is based on how much truck space your items take up. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  }
]

export default function OakvillePage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/oakville#service',
        name: "Junk Removal in Oakville",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/oakville',
        description: "Oakville junk removal for furniture, appliances, estate cleanouts and renovation debris. Call or text (905) 782-6332 for a free quote.",
        area: { '@type': 'City', name: "Oakville" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Oakville", url: 'https://durajunk.ca/service-areas/oakville' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">oakville</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Oakville</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">From the older homes near the lake in Old Oakville and Bronte to the newer neighbourhoods north of the QEW, DuraJunk helps Oakville residents and businesses get rid of unwanted furniture, appliances, renovation debris and household clutter. We serve Oakville and surrounding areas, and we offer same-day junk removal. Text photos to (905) 782-6332 and we'll send you a clear price before we arrive.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Oakville neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Old Oakville</strong>, the historic lakeside area near downtown with older homes</li><li><strong>Bronte</strong>, a lakeside village around the harbour</li><li><strong>Kerr Village</strong>, a mixed-use corridor along Kerr Street</li><li><strong>Glen Abbey and River Oaks</strong>, mature central neighbourhoods with established family homes</li><li><strong>West Oak Trails</strong>, in west Oakville near the hospital</li><li><strong>Joshua Creek and Iroquois Ridge North</strong>, newer east and northeast Oakville areas with many detached homes</li><li><strong>Palermo</strong>, newer west Oakville near Bronte Creek and Highway 407</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Homes, renovations and estate cleanouts in Oakville</h3>
          <p className="my-4"><strong>Older lakeside homes.</strong> Houses in Old Oakville and Bronte often have original features, basements and detached garages. Updates to these homes can leave behind old cabinetry, flooring, plaster and fixtures. Our <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link> covers drywall, lumber, tiles, old flooring, cabinets, countertops and old doors and windows.</p>
          <p className="my-4"><strong>Mature family neighbourhoods.</strong> In Glen Abbey and River Oaks, many homeowners are refreshing kitchens, bathrooms and basements. When a renovation is finished, the debris is heavy and awkward, and it isn't accepted in Halton's curbside bulk collection (details below).</p>
          <p className="my-4"><strong>Downsizing and estates.</strong> When a family home is sold or a loved one moves into care, clearing the whole house is a big job. Our <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> cover furniture, appliances, clothing, kitchen contents and the contents of garages, basements and storage areas. We leave the property broom-clean.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Halton Region's bulk and appliance collection rules</h3>
          <p className="my-4">Oakville's curbside waste is collected by Halton Region:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Bulk waste</strong> is collected <strong>once every other week with your garbage, up to 3 items</strong>. Bulk items are things over 50 lb that don't fit in a closed garbage bag, such as couches, chairs, tables, and mattresses and box springs (<strong>which must be wrapped in plastic</strong>). Items must be at the curb by 7 a.m. (<a href="https://www.halton.ca/for-residents/recycling-waste/curbside-collection-and-waste-sorting-guide" className="underline" target="_blank" rel="noopener noreferrer">Halton Region: Curbside Collection and Waste Sorting Guide</a>)</li><li><strong>Metal and appliances</strong> are collected <strong>by appointment only</strong>. You request a pickup online or by calling 311, and <strong>collection may take 2–3 weeks</strong> from the date of the request. Appliance doors must be removed, and tall appliances laid flat. (<a href="https://www.halton.ca/for-residents/recycling-waste/curbside-collection-and-waste-sorting-guide" className="underline" target="_blank" rel="noopener noreferrer">Halton Region: Curbside Collection and Waste Sorting Guide</a>)</li><li><strong>Building and demolition debris</strong> is on Halton's list of materials <strong>not accepted</strong> as bulk waste, along with electronics, tires, hazardous waste and propane tanks. (<a href="https://www.halton.ca/for-residents/recycling-waste/curbside-collection-and-waste-sorting-guide" className="underline" target="_blank" rel="noopener noreferrer">Halton Region: Curbside Collection and Waste Sorting Guide</a>)</li></ul>
          <p className="my-4">If you need a fridge gone this week, or you've got more than three bulky items or a load of renovation debris, waiting on a biweekly collection or a 2–3 week appliance appointment may not work. We come to your home, carry items out from wherever they are and haul them away.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Oakville</h3>
          <p className="my-4">Renovations and family-home sales are two common reasons to need junk hauled away in Oakville. Renovation leftovers are covered by <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, and whole-home jobs by <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>. We also pick up individual items through <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>, clear <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, and offer <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas. Carpet removal and storage unit cleanouts are available too.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">How much it costs and how to book</h3>
          <p className="my-4">Pricing is based on volume, meaning how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">Booking is simple: text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or fill out the <Link href="/contact" className="font-semibold underline">quote form</Link>. We're available 8am–10pm, 7 days a week. DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Oakville sits between <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link> to the east and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link> to the north, with <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link> and <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link> further east and <Link href="/service-areas/burlington" className="font-semibold underline">Burlington</Link> to the west. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Ready to book in Oakville?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Hazardous waste is handled with licensed disposal partners.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
