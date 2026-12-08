import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Mississauga | Furniture & Cleanouts | DuraJunk" },
  description:
    "Junk removal across Mississauga, from Port Credit condos to Meadowvale homes. Call (905) 782-6332 for a free quote.",
  alternates: { canonical: '/service-areas/mississauga' },
}

const faqs = [
  {
    "q": "How much does junk removal cost in Mississauga?",
    "a": "Cost depends on how much of our truck your items fill. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Can I put a fridge at the curb in Mississauga?",
    "a": "No. Peel Region no longer collects large appliances like refrigerators from the curb. They have to be taken to a Peel Community Recycling Centre, or picked up by a service like ours."
  },
  {
    "q": "Does Peel Region pick up furniture and mattresses?",
    "a": "Yes. Peel collects acceptable bulky items, including furniture and mattresses, from the curb for free on your regular garbage collection day, as long as they're out by 7 a.m."
  },
  {
    "q": "Do you remove junk from Mississauga condos?",
    "a": "Yes. We remove junk from condos and apartments. If your building requires a service elevator or loading dock booking, check with your property management first and let us know the details when you book."
  },
  {
    "q": "Do you offer same-day junk removal in Mississauga?",
    "a": "Yes. We offer same-day and next-day junk removal in Mississauga. Call or text us in the morning and we can often be there the same day."
  }
]

export default function MississaugaPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/mississauga#service',
        name: "Junk Removal in Mississauga",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/mississauga',
        description: "Junk removal across Mississauga, from Port Credit condos to Meadowvale homes. Call (905) 782-6332 for a free quote.",
        area: { '@type': 'City', name: "Mississauga" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Mississauga", url: 'https://durajunk.ca/service-areas/mississauga' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">mississauga</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Mississauga</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">DuraJunk removes furniture, appliances, renovation debris and whole-house clutter for homeowners, condo residents and businesses across Mississauga. Send a few photos by text to (905) 782-6332 and we'll reply with a free quote. Our two-person crew does the lifting, loading and hauling, and we offer same-day and next-day junk removal throughout Mississauga and the GTA.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Mississauga neighbourhoods we cover</h3>
          <p className="my-4">We serve all of Mississauga, including:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Port Credit and Lakeview</strong>, with a mix of lakeside condos, low-rise apartments and older detached homes</li><li><strong>Clarkson and Lorne Park</strong>, mostly established detached houses</li><li><strong>Streetsville</strong>, the historic village core with older homes and newer infill</li><li><strong>Erin Mills and Meadowvale</strong>, planned communities of detached homes and townhouses</li><li><strong>City Centre</strong>, the condo towers around Square One</li><li><strong>Cooksville, Mississauga Valleys, Rathwood and Hurontario</strong>, a blend of apartments, townhouses and post-war houses</li><li><strong>Malton</strong>, close to Pearson airport, with many bungalows and semis</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">How Mississauga housing shapes a removal</h3>
          <p className="my-4">In the <strong>City Centre and along the Port Credit waterfront</strong>, most jobs are in condo towers. The hard part is usually getting bulky items from the unit to the loading area. Many buildings ask residents to book the service elevator and a loading dock time, so check your building's move-out rules first. Tell us about any elevator or loading dock booking and we'll plan around it.</p>
          <p className="my-4">In <strong>established neighbourhoods like Clarkson, Lorne Park and Streetsville</strong>, homes often have finished basements that have slowly filled with stored furniture, old exercise equipment and boxes. Basement jobs mean stairs, so a clear path from the basement to the truck helps.</p>
          <p className="my-4">In <strong>Erin Mills and Meadowvale</strong>, many homes have double garages that have turned into storage. A <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage or basement cleanout</Link> clears that space in one visit.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Peel Region's bulky item and appliance rules</h3>
          <p className="my-4">Peel Region collects Mississauga's curbside waste, and it treats couches and fridges very differently. Furniture and mattresses that are too big for a bin count as bulky items, and Peel picks them up from the curb for free on your regular garbage day as long as they're out by 7 a.m. For most households that day comes every other week. (<a href="https://peelregion.ca/waste/garbage/bulky" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Bulky items</a>; <a href="https://peelregion.ca/waste/waste-collection-schedules/setting-out-your-bins" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Setting out your bins</a>)</p>
          <p className="my-4">Large appliances are the exception. Peel says it no longer collects refrigerators and other large metal appliances at the curb, so residents have to take them to a Peel Community Recycling Centre, where large metal appliances are accepted free of charge (<a href="https://peelregion.ca/waste/sorter/crc/refrigerator" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Refrigerator</a>). The same goes for renovation, construction and demolition materials, which aren't collected from the curb and carry drop-off fees for non-metal items at a CRC (<a href="https://peelregion.ca/waste/sorter/crc/construction-debris" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Construction debris</a>). If you live in an apartment or condo, Peel asks you to check with your property management about the building's collection services (<a href="https://peelregion.ca/waste/waste-collection-schedules/setting-out-your-bins" className="underline" target="_blank" rel="noopener noreferrer">Peel Region: Setting out your bins</a>).</p>
          <p className="my-4">The curb service works well if you have one sofa you can carry outside and you don't mind waiting for collection day. It's harder when the item is a fridge in a basement laundry room, when you have several pieces, or when a condo building doesn't allow items in common areas. In those cases we come inside, carry everything out and take it away.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Mississauga</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><Link href="/services/furniture-removal" className="font-semibold underline">Furniture removal</Link>: sofas, sectionals, bed frames, dressers and desks</li><li><Link href="/services/appliance-removal" className="font-semibold underline">Appliance removal</Link>: fridges, stoves, washers, dryers, dishwashers and freezers</li><li><Link href="/services/mattress-removal" className="font-semibold underline">Mattress removal</Link>: single mattresses through to full bedroom sets</li><li><Link href="/services/garage-basement-cleanout" className="font-semibold underline">Garage and basement cleanouts</Link></li><li><Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">Estate and hoarder cleanouts</Link>: whole-home cleanouts handled with care</li><li><Link href="/services/construction-debris-removal" className="font-semibold underline">Construction debris removal</Link>: drywall, lumber, tiles and old flooring</li><li><Link href="/services/hot-tub-removal" className="font-semibold underline">Hot tub removal</Link></li><li><Link href="/services/demolition" className="font-semibold underline">Demolition</Link>: sheds, decks, fences and pergolas</li></ul>
          <p className="my-4">We also remove carpets, empty storage units and clear office junk.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and how booking works</h3>
          <p className="my-4">Junk removal is priced by volume, meaning how much space your items take up in the truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li><strong>Send photos.</strong> Text photos of what needs to go to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>, or use the <Link href="/contact" className="font-semibold underline">quote form</Link>.</li><li><strong>Get a free quote.</strong> We reply with an free quote and available pickup times.</li><li><strong>We remove it.</strong> Our crew loads everything and disposes of it responsibly.</li></ol>
          <p className="my-4">We donate and recycle salvageable items. Our hours are 8am–10pm, seven days a week, and DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">We also serve <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Ready to clear it out?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
