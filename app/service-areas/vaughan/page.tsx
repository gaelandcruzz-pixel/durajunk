import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Vaughan | Woodbridge, Maple & More | DuraJunk" },
  description:
    "Junk removal in Vaughan for homes, condos and renovations. Call or text (905) 782-6332 for a free quote.",
  alternates: { canonical: '/service-areas/vaughan' },
}

const faqs = [
  {
    "q": "How many bulky items can I put at the curb in Vaughan?",
    "a": "Each bulky item, such as a mattress, chair or table, counts as one item toward Vaughan's three-item garbage limit on your scheduled garbage collection day."
  },
  {
    "q": "Does Vaughan pick up appliances at the curb?",
    "a": "Only by appointment. Large metal items and appliances are collected on Thursdays by appointment only, and fees apply. You can book through Service Vaughan."
  },
  {
    "q": "Can I put renovation debris out for garbage pickup in Vaughan?",
    "a": "No. Vaughan lists trade and construction materials, including renovation material, drywall and lumber, as unacceptable curbside materials. We remove renovation debris from your property."
  },
  {
    "q": "Do you work in Vaughan condos?",
    "a": "Yes, including condo and apartment units. Please check your building's rules for elevator and loading dock bookings before pickup."
  },
  {
    "q": "How do I get a junk removal quote in Vaughan?",
    "a": "Text photos to (905) 782-6332, email info@durajunk.ca or fill out the quote form. We'll respond with your price and the times we can come. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  }
]

export default function VaughanPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/vaughan#service',
        name: "Junk Removal in Vaughan",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/vaughan',
        description: "Junk removal in Vaughan for homes, condos and renovations. Call or text (905) 782-6332 for a free quote.",
        area: { '@type': 'City', name: "Vaughan" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Vaughan", url: 'https://durajunk.ca/service-areas/vaughan' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">vaughan</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Vaughan</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Vaughan stretches from the high-rise towers of the Vaughan Metropolitan Centre to the large lots of Kleinburg, and DuraJunk works across all of it. We remove furniture, appliances, garage and basement clutter, renovation debris and more, with same-day and next-day junk removal available across Vaughan and the GTA. Send photos by text to (905) 782-6332 for free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Communities and neighbourhoods in Vaughan</h3>
          <p className="my-4">Vaughan is made up of five communities: <strong>Woodbridge, Maple, Kleinburg, Thornhill and Concord</strong>. Within them are neighbourhoods such as:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Vaughan Metropolitan Centre (VMC)</strong> in Concord, the city's new downtown of condo towers around the subway station</li><li><strong>Vellore Village and Patterson</strong>, newer family communities</li><li><strong>Beverley Glen</strong>, an established southeast area with houses, townhomes and condos close to the Toronto boundary</li><li><strong>Maple</strong>, a mix of older and newer homes near the GO station</li><li><strong>Kleinburg</strong>, known for larger lots and bigger homes</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Removal jobs by housing type</h3>
          <p className="my-4"><strong>Condo towers at the VMC and in Thornhill.</strong> Condo removals are often about logistics: service elevators, loading areas and building rules on when large items can be moved. If your building has a booking system for the elevator or loading dock, reserve it before pickup day and share the time with us. We'll carry the items from your unit.</p>
          <p className="my-4"><strong>Larger homes in Kleinburg, Woodbridge and Maple.</strong> Bigger houses mean bigger cleanouts. Finished basements, three-car garages and backyard structures such as old sheds or pergolas can add up to a full truck. Our crew takes apart outdoor structures like sheds, pergolas and decks and hauls the lumber away in one visit.</p>
          <p className="my-4"><strong>Renovations.</strong> Many established Vaughan homes are being updated room by room. Leftover drywall, old cabinets, tile and flooring pile up fast, and they can't go out with regular garbage (see below).</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Vaughan's rules for bulky items and appliances</h3>
          <p className="my-4">The City of Vaughan sets its own curbside rules:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Large and bulky items</strong> such as mattresses, chairs and tables can go curbside on your scheduled garbage collection day, but <strong>each piece counts as one item toward the three-item garbage limit</strong>. Items must be kept dry and must not exceed 68 kg (150 lb). Place everything at the curb by 7 a.m. (<a href="https://www.vaughan.ca/news/how-dispose-large-bulky-items-and-appliances" className="underline" target="_blank" rel="noopener noreferrer">City of Vaughan: large, bulky items and appliances</a>)</li><li><strong>Large metal items and appliances</strong>, such as refrigerators and dishwashers, are <strong>collected by appointment only on Thursdays, and fees apply</strong>. Appointments are booked and paid through Service Vaughan or by calling 905-832-2281. (<a href="https://www.vaughan.ca/news/how-dispose-large-bulky-items-and-appliances" className="underline" target="_blank" rel="noopener noreferrer">City of Vaughan: large, bulky items and appliances</a>)</li><li><strong>Trade and construction materials</strong>, including renovation material, windows, glass, drywall and lumber, are on Vaughan's list of unacceptable curbside materials. The city points residents to York Region depots for these. (<a href="https://www.vaughan.ca/residential/garbage-and-recycling/garbage-largebulky-items/non-collectible-waste" className="underline" target="_blank" rel="noopener noreferrer">City of Vaughan: Non-Collectible Waste</a>)</li></ul>
          <p className="my-4">For a household clearing out several rooms, the three-item limit can be a problem, and appliance appointments only happen on certain days. We pick up from inside your home on a day that suits you, and we don't need you to book a separate appliance appointment.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Vaughan</h3>
          <p className="my-4">Vaughan jobs often mix furniture, appliances and renovation debris in one load. Each service has its own page: <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> (including fridges, stoves, washers, dryers and dishwashers), <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>, <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas. Storage unit cleanouts, carpet removal and office junk removal round out the list.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Price and booking</h3>
          <p className="my-4">Your price depends on volume: how much room your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use our <Link href="/contact" className="font-semibold underline">quote form</Link>. You can reach us 8am–10pm, 7 days a week. DuraJunk is $2M insured, and we donate and recycle salvageable items.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Vaughan borders <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link> to the south, <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill</Link> to the east and <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link> to the west. We also serve <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link> and <Link href="/service-areas/bolton" className="font-semibold underline">Bolton</Link> to the northwest. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Clearing out in Vaughan?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
