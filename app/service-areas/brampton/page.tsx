import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Brampton | Same-Day & Next-Day | DuraJunk" },
  description:
    "Brampton junk removal for garages, basements, furniture and appliances. Text photos to (905) 782-6332 for a free quote.",
  alternates: { canonical: '/service-areas/brampton' },
}

const faqs = [
  {
    "q": "How much does junk removal cost in Brampton?",
    "a": "Pricing is based on volume, meaning how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Will the city pick up my old fridge in Brampton?",
    "a": "Not from the curb. Peel Region says it no longer collects large appliances at the curb, so residents take them to a Peel Community Recycling Centre. We can pick up the appliance from inside your home instead."
  },
  {
    "q": "Can I get rid of renovation debris through curbside pickup in Brampton?",
    "a": "No. Peel Region does not collect renovation, construction or demolition materials from the curb. We haul renovation debris away, except asbestos-containing materials and debris contaminated with disturbed lead paint."
  },
  {
    "q": "Do you offer same-day junk removal in Brampton?",
    "a": "Yes. Call or text us early in the day and we can often be there the same day. We also offer next-day bookings for less urgent jobs."
  },
  {
    "q": "What areas of Brampton do you serve?",
    "a": "All of Brampton, including Bramalea, Springdale, Heart Lake, Castlemore, Mount Pleasant, Sandringham, Fletcher's Creek, Bram West, Snelgrove, Gore Meadows and downtown."
  }
]

export default function BramptonPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/brampton#service',
        name: "Junk Removal in Brampton, ON",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/brampton',
        description: "Brampton junk removal for garages, basements, furniture and appliances. Text photos to (905) 782-6332 for a free quote.",
        area: { '@type': 'City', name: "Brampton" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Brampton, ON", url: 'https://durajunk.ca/service-areas/brampton' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">brampton</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Brampton, ON</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Brampton is home base for DuraJunk, and it's where we've filmed jobs like our <Link href="/jobs/trellis-removal-brampton" className="font-semibold underline">garden trellis teardown</Link>, <Link href="/jobs/pergola-removal-brampton" className="font-semibold underline">pergola removal</Link> and <Link href="/jobs/sunroom-cleanout-brampton" className="font-semibold underline">sunroom cleanout</Link>. Whether it's a packed garage in Springdale, a basement in Bramalea or renovation debris from a kitchen redo, our two-person crew handles the lifting, loading and disposal. Text photos to (905) 782-6332 and we'll send you free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Neighbourhoods across Brampton</h3>
          <p className="my-4">We work in every part of Brampton, including:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Downtown Brampton</strong>, with older homes near the historic core</li><li><strong>Bramalea</strong>, one of the city's older planned communities, with bungalows, semis and townhouses</li><li><strong>Springdale, Castlemore and Gore Meadows</strong>, newer subdivisions with large detached homes</li><li><strong>Mount Pleasant</strong>, with many townhouses and newer detached homes near the GO station</li><li><strong>Heart Lake, Fletcher's Creek, Sandringham, Bram West and Snelgrove</strong></li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">What Brampton homes mean for junk removal</h3>
          <p className="my-4">A lot of Brampton's newer housing is built around the two-car garage. Over the years those garages fill with seasonal items, tools, old furniture and boxes, until the car ends up parked in the driveway. Our garage cleanouts regularly deal with exactly this.</p>
          <p className="my-4">Many Brampton homes also have <strong>finished basements or basement apartments</strong>. When a tenant moves out or a basement is renovated, the leftover furniture and debris usually has to come up a narrow staircase. We bring dollies and plan the route before we start carrying.</p>
          <p className="my-4">Older parts of the city, like <strong>Bramalea and downtown</strong>, have homes that have been lived in for decades. These are where we often see estate cleanouts, carpet removal that reveals the original hardwood underneath, and renovation debris from updating kitchens and bathrooms.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Peel Region rules for bulky items, appliances and renovation debris</h3>
          <p className="my-4">Peel Region runs curbside waste collection in Brampton. Here's how it treats the items people most often want gone:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Bulky items like furniture and mattresses</strong> are collected from the curb for free on your regular garbage collection day if they're out by 7 a.m. There is no limit on the number of bulky items set out, as long as you follow the collection rules. (<a href="https://peelregion.ca/waste/garbage/bulky" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Bulky items</a>; <a href="https://peelregion.ca/by-laws/by-law-number-57-2026" className="underline" target="_blank" rel="noopener noreferrer">Peel Region By-law 57-2026</a>)</li><li><strong>Large appliances</strong> such as refrigerators, freezers, stoves, washers and dryers are not collected at the curb. They must be taken to a Peel Community Recycling Centre, where large metal appliances are accepted free of charge. (<a href="https://peelregion.ca/waste/crc/acceptable" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Acceptable CRC items</a>)</li><li><strong>Renovation, construction and demolition materials</strong> are not collected from the curb. They can be dropped off at a Community Recycling Centre, and fees apply to non-metal waste. (<a href="https://peelregion.ca/waste/sorter/crc/construction-debris" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Construction debris</a>)</li></ul>
          <p className="my-4">So if you have a single couch you can get to the curb yourself, Peel's free pickup may be all you need. If you have a fridge in the basement, a garage full of mixed junk or a pile of drywall after a renovation, we can carry it out from inside the house and haul it away in one visit.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">What we remove in Brampton</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><Link href="/services/furniture-removal" className="font-semibold underline">Furniture</Link>: sofas, sectionals, mattresses, bed frames, dressers and desks</li><li><Link href="/services/appliance-removal" className="font-semibold underline">Appliances</Link>: fridges, stoves, washers, dryers, dishwashers and freezers</li><li><Link href="/services/mattress-removal" className="font-semibold underline">Mattresses</Link> and box springs</li><li><Link href="/services/garage-basement-cleanout" className="font-semibold underline">Garage and basement cleanouts</Link>, including years of accumulated junk cleared in one visit</li><li><Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">Estate and hoarder cleanouts</Link>, handled respectfully</li><li><Link href="/services/construction-debris-removal" className="font-semibold underline">Construction and renovation debris</Link>: drywall, lumber, tiles and concrete</li><li><Link href="/services/hot-tub-removal" className="font-semibold underline">Hot tubs</Link></li><li><Link href="/services/demolition" className="font-semibold underline">Demolition</Link>: sheds, decks, fences and pergolas taken down and hauled away</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">How pricing and booking work</h3>
          <p className="my-4">We price by volume, meaning how much space your items take up in the truck, not by weight or by the number of items. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">The quickest way to get a quote is to text photos to (905) 782-6332. You can also email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or fill out the <Link href="/contact" className="font-semibold underline">online quote form</Link>. We offer same-day and next-day bookings. Our hours are 8am–10pm, 7 days a week, and DuraJunk is $2M insured.</p>
          <p className="my-4">We donate and recycle salvageable items. Hazardous waste, propane tanks, asbestos-containing materials and medical or biological waste are items we can't take.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">We're close by in <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>, with <Link href="/service-areas/bolton" className="font-semibold underline">Bolton</Link> to the north, and we serve <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link> and the rest of the GTA. Browse <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Need junk removed in Brampton?</strong> Call or text photos to (905) 782-6332, or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
          <p className="my-4">Hazardous waste is handled with licensed disposal partners.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
