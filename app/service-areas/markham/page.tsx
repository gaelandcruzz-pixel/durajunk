import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Markham | Unionville to Cornell | DuraJunk" },
  description:
    "Junk removal in Markham for furniture, appliances, estate cleanouts and renovation debris. Call or text (905) 782-6332 for a free quote.",
  alternates: { canonical: '/service-areas/markham' },
}

const faqs = [
  {
    "q": "How do I get rid of a broken fridge in Markham?",
    "a": "The City of Markham collects broken appliances once a month by appointment for a fee per appliance (effective January 1, 2026). You can also have us pick it up from inside your home."
  },
  {
    "q": "What is the bulky item limit in Markham?",
    "a": "Markham collects broken bulky items every other week on your clear bag garbage day, with a maximum of 3 items per collection and no appointment needed."
  },
  {
    "q": "Does Markham pick up renovation debris at the curb?",
    "a": "No. Markham does not collect renovation or construction material like drywall, tiles and concrete at the curb. Residents can drop it off at the Earl Turcott Waste Management Facility for a fee, or we can haul it away."
  },
  {
    "q": "How much does junk removal cost in Markham?",
    "a": "The cost depends on volume: how much of the truck your items fill. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Which Markham neighbourhoods do you serve?",
    "a": "We serve all of Markham, including Unionville, Markham Village, Thornhill, Milliken Mills, Berczy Village, Wismer, Cathedraltown, Cornell and Angus Glen."
  }
]

export default function MarkhamPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/markham#service',
        name: "Junk Removal in Markham, ON",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/markham',
        description: "Junk removal in Markham for furniture, appliances, estate cleanouts and renovation debris. Call or text (905) 782-6332 for a free quote.",
        area: { '@type': 'City', name: "Markham" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Markham, ON", url: 'https://durajunk.ca/service-areas/markham' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">markham</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Markham, ON</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">DuraJunk removes furniture, appliances, mattresses, garage and basement clutter, estate contents and renovation debris across Markham. We offer same-day and next-day junk removal throughout the GTA, and our two-person crew handles all the heavy lifting. Text photos to (905) 782-6332 for a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Markham communities we serve</h3>
          <p className="my-4">Markham's communities range from heritage main streets to brand-new subdivisions:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Unionville and Markham Village</strong>, historic areas with older homes along their main streets</li><li><strong>Thornhill (Markham side) and Milliken Mills</strong>, established neighbourhoods in south Markham with mature detached homes</li><li><strong>Berczy Village, Wismer and Cathedraltown</strong>, newer family subdivisions</li><li><strong>Cornell</strong>, a planned community with a mix of townhouses and detached homes</li><li><strong>Angus Glen</strong>, known for larger estate-style homes</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Older homes, new subdivisions and condos</h3>
          <p className="my-4"><strong>Older homes in Unionville, Markham Village and Thornhill.</strong> These houses often have basements and garages that have collected decades of belongings, plus older furniture that needs replacing. When a family downsizes or a long-time owner moves into care, the result can be a full <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate cleanout</Link>.</p>
          <p className="my-4"><strong>Newer subdivisions in Berczy Village, Wismer and Cornell.</strong> Newer homes often come with big garages and finished basements. After a move-in, leftover boxes, old furniture from the previous home and packaging can pile up quickly. A <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage or basement cleanout</Link> gets the space back.</p>
          <p className="my-4"><strong>Condos and apartments.</strong> The City of Markham tells apartment and condominium residents to contact their property manager about bulky items. Buildings often have their own rules for moving large items through hallways and elevators, so check with your building before pickup day.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Markham's bulky item and appliance rules</h3>
          <p className="my-4">The City of Markham runs its own waste collection, separate from York Region's depots:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Broken bulky items</strong> like couches, chairs, mattresses and box springs are collected <strong>every other week</strong> on your regular clear bag garbage day, with no appointment needed. There's a <strong>maximum of 3 items</strong>, and items must be at the curb by 7 a.m., no earlier than the night before. (<a href="https://www.markham.ca/neighbourhood-services/recycling-garbage/furniture-bulky-items" className="underline" target="_blank" rel="noopener noreferrer">City of Markham: Furniture &amp; Bulky Items</a>)</li><li><strong>Broken appliances</strong> such as refrigerators, stoves, washers and dryers are collected <strong>once a month by appointment</strong>, and it <strong>charges a fee for each appliance</strong> (effective January 1, 2026). Book and pay by calling 905-477-5530, and remove fridge and freezer doors before setting them out. (<a href="https://www.markham.ca/neighbourhood-services/recycling-garbage/appliances-metal-items" className="underline" target="_blank" rel="noopener noreferrer">City of Markham: Appliances &amp; Metal Items</a>)</li><li><strong>Renovation or construction material</strong> like drywall, tiles and concrete is <strong>not collected at the curb</strong>. Residents can drop it off at the Earl Turcott Waste Management Facility at 300 Rodick Road, where fees apply. (<a href="https://www.markham.ca/neighbourhood-services/recycling-garbage/curbside-collection" className="underline" target="_blank" rel="noopener noreferrer">City of Markham: Curbside Collection</a>)</li></ul>
          <p className="my-4">City pickup is a good fit for a couple of broken items you can carry to the curb. It gets harder when items are upstairs or in the basement, when you have more than three pieces, or when you're dealing with appliances and renovation debris on different schedules. We remove items from inside your home, load them and take them away in one visit.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Services available in Markham</h3>
          <p className="my-4">Markham jobs range from swapping out one old couch to clearing a whole estate. Individual pickups are covered on our <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link> pages. Whole-property jobs fall under <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> and <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>. Renovation leftovers are handled through <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>, and we also offer <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link> of sheds, decks, fences and pergolas. On top of that, we tear out and haul away carpet, empty storage units and clear office junk.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing, hours and booking</h3>
          <p className="my-4">We price junk removal by volume, based on how much space your items take up in the truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li>Text photos of the items to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>.</li><li>We send you an free quote and available pickup times.</li><li>Our two-person crew shows up, loads everything and disposes of it responsibly.</li></ol>
          <p className="my-4">You can reach us from 8am to 10pm any day of the week, and DuraJunk carries $2M in insurance. We donate and recycle salvageable furniture, household items and materials.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Markham is next to <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill</Link> to the west and <Link href="/service-areas/scarborough" className="font-semibold underline">Scarborough</Link> to the south, with <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link> and <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link> nearby and <Link href="/service-areas/stouffville" className="font-semibold underline">Stouffville</Link> to the north. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Got junk in Markham?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
