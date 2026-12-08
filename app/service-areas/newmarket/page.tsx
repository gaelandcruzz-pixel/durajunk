import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Newmarket | Large Item Pickup | DuraJunk" },
  description:
    "Newmarket junk removal for historic downtown homes and newer neighbourhoods. Furniture, appliances and cleanouts. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/newmarket' },
}

const faqs = [
  {
    "q": "Do I need a tag for large-item pickup in Newmarket?",
    "a": "Yes. Newmarket requires you to buy a large item tag and book an appointment with GFL before placing large items at the curb. The Town charges a fee for each large item tag, and each item needs its own tag."
  },
  {
    "q": "How many large items can I put out in Newmarket?",
    "a": "No more than five items per collection. To have them collected on your scheduled garbage day, requests must be received by 11 a.m. on the Monday of your garbage collection week."
  },
  {
    "q": "Does Newmarket collect construction waste at the curb?",
    "a": "No. The Town says construction waste such as drywall, concrete and wood is not accepted in its curbside waste and recycling program."
  },
  {
    "q": "Do you offer same-day junk removal in Newmarket?",
    "a": "Yes. We offer same-day service. For a same-day pickup in Newmarket, call or text (905) 782-6332 early in the day."
  },
  {
    "q": "Can you remove large mirrors or glass furniture in Newmarket?",
    "a": "Newmarket's curbside program doesn't accept large mirrors, and glass must be removed from large items before collection. Text us a photo and we'll confirm whether we can take your item."
  }
]

export default function NewmarketPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/newmarket#service',
        name: "Junk Removal in Newmarket",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/newmarket',
        description: "Newmarket junk removal for historic downtown homes and newer neighbourhoods. Furniture, appliances and cleanouts. Call or text for a free quote.",
        area: { '@type': 'City', name: "Newmarket" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Newmarket", url: 'https://durajunk.ca/service-areas/newmarket' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">newmarket</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Newmarket</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Newmarket is a northern York Region town on the Holland River, with a historic Main Street downtown and newer subdivisions spreading out to the east, west and south. DuraJunk serves Newmarket as part of our service area, which runs from Hamilton to Ajax and north to Barrie. We remove furniture, appliances, renovation debris and household clutter, and we offer same-day service. Text photos to (905) 782-6332 and we'll reply with a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Newmarket neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Central Newmarket</strong>, the historic downtown around Main Street, Riverwalk Commons and Fairy Lake</li><li><strong>Glenway Estates</strong>, a west-central neighbourhood near Upper Canada Mall</li><li><strong>Stonehaven-Wyndham</strong>, a southeast area with larger executive homes</li><li><strong>Summerhill Estates</strong>, in the southwest between Yonge Street and Bathurst Street</li><li><strong>Armitage</strong>, south-central Newmarket</li><li><strong>Gorham-College Manor</strong>, central-east Newmarket near Southlake Regional Health Centre</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Heritage homes and newer subdivisions</h3>
          <p className="my-4"><strong>Heritage homes downtown.</strong> Older homes around Main Street often have steep stairs, small basements and original features. Renovations can produce plaster, old flooring and fixtures, and Newmarket doesn't accept construction waste in its curbside program (see below).</p>
          <p className="my-4"><strong>Larger homes in Stonehaven-Wyndham and Summerhill Estates.</strong> Bigger homes mean bigger cleanouts when families move or downsize. Our <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> handle whole-house jobs, and we leave the property broom-clean.</p>
          <p className="my-4"><strong>Established family areas like Glenway and Armitage.</strong> Garages and basements in these neighbourhoods collect bikes, tools, old furniture and boxes. Our <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> clear them out in one visit.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Newmarket's large-item tag and booking system</h3>
          <p className="my-4">Newmarket's large-item program takes a few steps, because it requires both a paid tag and a booked appointment:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>You must <strong>buy a large item tag</strong> and <strong>book an appointment with GFL</strong>, the Town's collection contractor, at 1-866-421-5625 before putting large items at the curb. The Town charges <strong>a fee</strong> for each large item tag. (<a href="https://www.newmarket.ca/resident-services/waste-organics/curbside-collection/large-item-collection" className="underline" target="_blank" rel="noopener noreferrer">Town of Newmarket: Large Item Collection</a>, <a href="https://www.newmarket.ca/resident-services/waste-organics/curbside-collection" className="underline" target="_blank" rel="noopener noreferrer">Town of Newmarket: Curbside Collection</a>)</li><li>The limit is <strong>five items per collection</strong>, each with its own tag, at the curb by 7 a.m. on your garbage day. To be collected that week, requests must reach GFL <strong>by 11 a.m. on the Monday of your garbage collection week</strong>. (<a href="https://www.newmarket.ca/resident-services/waste-organics/curbside-collection/large-item-collection" className="underline" target="_blank" rel="noopener noreferrer">Town of Newmarket: Large Item Collection</a>)</li><li><strong>Appliances and large metal items</strong> also need a large item tag and a booked special curbside collection. (<a href="https://www.newmarket.ca/resident-services/waste-organics/curbside-collection/large-item-collection" className="underline" target="_blank" rel="noopener noreferrer">Town of Newmarket: Large Item Collection</a>)</li><li><strong>Large items containing glass</strong>, such as glass table tops and curio cabinets, must have the glass removed, and <strong>large mirrors aren't accepted</strong>. (<a href="https://www.newmarket.ca/resident-services/waste-organics/curbside-collection/large-item-collection" className="underline" target="_blank" rel="noopener noreferrer">Town of Newmarket: Large Item Collection</a>)</li><li><strong>Construction waste</strong> such as drywall, concrete and wood isn't accepted in the Town's curbside program. (<a href="https://www.newmarket.ca/resident-services/waste-organics/curbside-collection/garbage-collection" className="underline" target="_blank" rel="noopener noreferrer">Town of Newmarket: Garbage Collection</a>)</li></ul>
          <p className="my-4">Buying tags, booking with the contractor and getting items to the curb by 7 a.m. adds up to a lot of steps. We pick up from wherever the items are inside your home, so there's no trip to buy tags and no curb deadline.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Newmarket</h3>
          <p className="my-4">Newmarket customers can book <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link> for individual items. For projects, we offer <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> and <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>, as well as <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">Our prices are based on volume, meaning how much space your items take up in the truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. We're available 8am–10pm, 7 days a week. DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Newmarket is just north of <Link href="/service-areas/aurora" className="font-semibold underline">Aurora</Link>, with <Link href="/service-areas/bradford" className="font-semibold underline">Bradford</Link> and <Link href="/service-areas/barrie" className="font-semibold underline">Barrie</Link> further north and <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill</Link> to the south. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Clearing out in Newmarket?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Emergency appointments have an extra fee, disclosed after an in-person inspection.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
