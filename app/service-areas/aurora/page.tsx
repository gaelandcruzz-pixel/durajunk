import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Aurora | Furniture & Cleanouts | DuraJunk" },
  description:
    "Aurora junk removal for heritage homes, estate properties and family neighbourhoods. Furniture, appliances and cleanouts. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/aurora' },
}

const faqs = [
  {
    "q": "Are large items still picked up automatically in Aurora?",
    "a": "No. The Town of Aurora says large items such as furniture, mattresses, metal and appliances will no longer be automatically picked up when placed at the curb. Residents schedule a pickup with GFL."
  },
  {
    "q": "When do I need to book large-item pickup in Aurora?",
    "a": "Large-item requests must be submitted by Monday at 11 a.m. to be included in that week's collection. Appliance requests must be submitted by Friday at 10 a.m. for the following week, and appliances are only collected on Mondays."
  },
  {
    "q": "Does Aurora collect construction debris at the curb?",
    "a": "No. The Town says construction and demolition waste, such as concrete, brick, wood and drywall, is not collected at the curbside in Aurora."
  },
  {
    "q": "Are pianos collected in Aurora's large-item program?",
    "a": "No. The Town says massage chairs and pianos are not part of the large item collection program and should be disposed of at a waste depot. DuraJunk removes pianos, so we can pick yours up from inside your home."
  },
  {
    "q": "Do you offer same-day junk removal in Aurora?",
    "a": "Yes, we offer same-day service. Text us photos of your items and ask about same-day pickup in Aurora."
  }
]

export default function AuroraPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/aurora#service',
        name: "Junk Removal in Aurora",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/aurora',
        description: "Aurora junk removal for heritage homes, estate properties and family neighbourhoods. Furniture, appliances and cleanouts. Call or text for a free quote.",
        area: { '@type': 'City', name: "Aurora" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Aurora", url: 'https://durajunk.ca/service-areas/aurora' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">aurora</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Aurora</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Aurora is a York Region town along Yonge Street, known for its historic Aurora Village core, established family neighbourhoods and large estate properties. DuraJunk serves Aurora within our service area, which runs from Hamilton to Ajax and north to Barrie. We remove furniture, appliances, renovation debris and household clutter, and we offer same-day service. Text photos of your items to (905) 782-6332 for a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Aurora neighbourhoods</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Aurora Village</strong>, the historic, walkable downtown around Yonge and Wellington, with heritage homes and condos</li><li><strong>Aurora Heights</strong>, a west-central post-war family area</li><li><strong>Bayview Wellington</strong>, east of downtown, with detached homes, townhomes and condos</li><li><strong>Hills of St. Andrew</strong>, a hilly estate area in the northwest</li><li><strong>Aurora Estates</strong>, a gated community of large properties in south Aurora</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Heritage homes, estate properties and family neighbourhoods</h3>
          <p className="my-4"><strong>Heritage homes in Aurora Village.</strong> Older homes in the village often have narrow halls and stairways. Moving a heavy wardrobe or sofa out takes care, and our two-person crew handles the lifting.</p>
          <p className="my-4"><strong>Estate properties in Hills of St. Andrew and Aurora Estates.</strong> Large homes can hold a lot: multiple living areas, finished basements, garages and outbuildings. When a property is sold or its owners downsize, the cleanout can be substantial. Our <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> work room by room and leave the property broom-clean.</p>
          <p className="my-4"><strong>Family neighbourhoods like Aurora Heights and Bayview Wellington.</strong> Renovations, appliance replacements and garage clear-outs are typical here. Old furniture and appliances from these jobs are covered by <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link> and <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link>.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Aurora's scheduled large-item collection</h3>
          <p className="my-4">Aurora has changed how it collects large items. The Town says large items such as furniture, mattresses, metal and appliances "will no longer be automatically picked up when placed at the curb." Instead, residents schedule a pickup directly with GFL. (<a href="https://www.aurora.ca/town-services/garbage-recycling-and-composting/large-item-collection/" className="underline" target="_blank" rel="noopener noreferrer">Town of Aurora: Large Item Collection</a>)</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Large-item booking window:</strong> requests must be submitted <strong>by Monday at 11 a.m.</strong> to be included in that week's collection. (<a href="https://www.aurora.ca/town-services/garbage-recycling-and-composting/large-item-collection/" className="underline" target="_blank" rel="noopener noreferrer">Town of Aurora: Large Item Collection</a>)</li><li><strong>Appliance booking window:</strong> requests must be submitted <strong>by Friday at 10 a.m.</strong> for the following week's collection, and <strong>appliance pickup is only on Mondays</strong>. (<a href="https://www.aurora.ca/town-services/garbage-recycling-and-composting/large-item-collection/" className="underline" target="_blank" rel="noopener noreferrer">Town of Aurora: Large Item Collection</a>)</li><li>Each household can place <strong>a maximum of five items</strong> at the curb per collection, by 7 a.m. (<a href="https://www.aurora.ca/town-services/garbage-recycling-and-composting/large-item-collection/" className="underline" target="_blank" rel="noopener noreferrer">Town of Aurora: Large Item Collection</a>)</li><li><strong>Massage chairs and pianos aren't part of the large-item program</strong> and must go to a waste depot. (<a href="https://www.aurora.ca/town-services/garbage-recycling-and-composting/large-item-collection/" className="underline" target="_blank" rel="noopener noreferrer">Town of Aurora: Large Item Collection</a>)</li><li><strong>Construction and demolition waste</strong>, such as concrete, brick, wood and drywall, isn't collected at the curb. (<a href="https://www.aurora.ca/home-and-property/garbage-recycling-and-composting/collection-information/" className="underline" target="_blank" rel="noopener noreferrer">Town of Aurora: Collection Information</a>)</li></ul>
          <p className="my-4">Missing the Monday deadline means waiting another week, and an appliance request made after the Friday 10 a.m. cutoff moves to a later week. If you need items gone sooner, or have more than five, we can pick them up from inside your home.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Aurora</h3>
          <p className="my-4">Aurora residents can book <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link> for single items. For bigger jobs, we offer <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link>, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link> and <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>. Backyards are covered by <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link>, where we take apart old sheds, decks, fences and pergolas.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">Pricing depends on volume, meaning how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">To book, text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or fill out the <Link href="/contact" className="font-semibold underline">contact form</Link>. Our phones are answered 8am–10pm, 7 days a week, and DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Aurora is between <Link href="/service-areas/newmarket" className="font-semibold underline">Newmarket</Link> to the north and <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill</Link> to the south, with <Link href="/service-areas/barrie" className="font-semibold underline">Barrie</Link> further north along Highway 400. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Ready to book in Aurora?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Emergency appointments have an extra fee, disclosed after an in-person inspection.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
