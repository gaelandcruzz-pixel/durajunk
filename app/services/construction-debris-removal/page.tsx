import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: "Construction & Renovation Debris Removal Toronto \\",
  description:
    "Drywall, lumber, tile and old cabinets hauled away after your renovation in Toronto & the GTA. We load and remove it. Text photos for a free quote.",
  alternates: { canonical: '/services/construction-debris-removal' },
}

const faqs = [
  {
    "q": "How much does renovation debris removal cost?",
    "a": "We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Pricing is based on volume and weight. Heavy materials like tile and drywall cost more per volume than lightweight debris. We accept cash, credit, debit and e-transfer. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Does the City of Toronto pick up renovation debris at the curb?",
    "a": "No. The City directs residents to take construction and renovation waste to a Drop-Off Depot or use a private company."
  },
  {
    "q": "Do you remove drywall and old flooring?",
    "a": "Yes. We remove drywall, plaster, old flooring, tile, lumber, cabinets and fixtures."
  },
  {
    "q": "Can you remove debris with asbestos?",
    "a": "No. If you suspect asbestos, it needs to be tested and removed by a licensed contractor before we can haul debris from that area."
  },
  {
    "q": "Do you load the debris, or do I have to?",
    "a": "We load it. Our two-person crew carries and loads the debris from wherever it is."
  }
]

export default function ConstructionDebrisRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/construction-debris-removal#service',
        name: "Construction and Renovation Debris Removal in Toronto and the GTA",
        serviceType: "Construction and Renovation Debris Removal in Toronto and the GTA",
        url: 'https://durajunk.ca/services/construction-debris-removal',
        description: "Drywall, lumber, tile and old cabinets hauled away after your renovation in Toronto & the GTA. We load and remove it. Text photos for a free quote.",
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Services", url: 'https://durajunk.ca/services' },
        { name: "Construction and Renovation Debris Removal in Toronto and the GTA", url: 'https://durajunk.ca/services/construction-debris-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Service</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Construction and Renovation Debris Removal in Toronto and the GTA</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">The renovation is finished, but the drywall scraps, old lumber, torn-out tile and broken fixtures are still piled in the garage or driveway. DuraJunk removes construction and renovation debris from homes, condos and job sites across Toronto and the GTA. Text us photos for a free quote, and we load and haul it all away.</p>
          <p className="my-4"><strong>Call or text (905) 782-6332</strong> · <strong>Email [info@durajunk.ca](mailto:info@durajunk.ca)</strong> · Open 8am–10pm, 7 days a week</p>
          <p className="my-4"><a href="tel:9057826332" className="underline">Call (905) 782-6332</a> · <Link href="/contact" className="font-semibold underline">Get a Free Quote</Link></p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What's Included in Debris Removal</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Loading debris from inside the house, basement, garage, driveway or yard</li><li>Carrying bagged and loose material out to the truck</li><li>Hauling everything away to the appropriate facility</li><li>Carpet and underpad removal if needed (additional service)</li></ul>
          <p className="my-4">You don't have to rent a bin, load it yourself, or make trips to a drop-off depot.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Renovation and Construction Debris We Remove</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Drywall and plaster scraps</li><li>Old lumber, trim and baseboards</li><li>Ceramic and porcelain tile</li><li>Old flooring, including hardwood, laminate and vinyl plank</li><li>Carpet and underpad</li><li>Old cabinetry and countertops</li><li>Broken fixtures such as sinks, toilets and bathtubs</li><li>Old doors and windows, frames included</li><li>Insulation (non-asbestos)</li><li>Bags and boxes of mixed renovation waste</li><li>Concrete, brick, soil and stone</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Materials We Can't Take</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Asbestos-containing materials:</strong> Homes built before 1990 may have asbestos in floor tiles, ceiling tiles, insulation or pipe wrap. If you suspect asbestos, it needs to be tested and removed by a licensed contractor.</li><li><strong>Lead paint:</strong> If lead paint was disturbed during the renovation, it needs proper containment and disposal.</li><li><strong>Hazardous waste:</strong> Paint, solvents, chemicals and similar materials. Toronto residents can drop these off at a City Drop-Off Depot.</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How Debris Removal Works</h2>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li><strong>Send photos.</strong> Text photos of the debris to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>, or use our <Link href="/contact" className="font-semibold underline">quote form</Link>. Tell us roughly how much there is and where it's located.</li><li><strong>Get a quote.</strong> We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</li><li><strong>Pick a time.</strong> We offer same-day and next-day pickup.</li><li><strong>We load and haul it away.</strong> Our two-person crew loads the debris and takes it away, leaving the space clear.</li></ol>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Renovation Debris Rules in Toronto</h2>
          <p className="my-4">In Toronto, construction and renovation waste such as drywall, lumber, cabinets, countertops, tile, doors and bathtubs isn't picked up as curbside oversized items. The City directs residents to take these materials to a Drop-Off Depot or use a private company. Fees apply at Drop-Off Depots, and concrete, bricks, soil, stone and asphalt aren't accepted there at all. We take concrete, brick, soil and stone, so we can clear those too. Sources: <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Oversized &amp; Metal Items</a> and <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/drop-off-depots/accepted-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Items Accepted at Drop-Off Depots</a>.</p>
          <p className="my-4">Hiring a junk removal crew means you don't need a truck or trailer, and you don't have to load and unload heavy material yourself.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Bin Rental vs. Junk Removal</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Bin rental</strong> can make sense if you're generating debris over several weeks and need somewhere to throw things as the work goes on. You do all the loading yourself.</li><li><strong>Junk removal</strong> makes sense for a single cleanup at the end of a project. We show up, load everything and haul it away in one visit.</li></ul>
          <p className="my-4">For many residential renovations, such as a bathroom, kitchen or basement, one junk removal visit at the end is the simplest option. If an old shed, deck, fence or pergola needs to come down first, see our <Link href="/services/demolition" className="font-semibold underline">demolition service</Link>.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Tips for a Faster Cleanup</h2>
          <p className="my-4">The fastest jobs are ones where debris is already bagged or piled in one spot, such as a garage, driveway or staging area near the exit. If debris is spread across several rooms and floors, the job takes longer. We can still go room by room if needed.</p>
          <p className="my-4">Contractors and renovators:</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Construction Debris Removal Across Toronto and the GTA</h2>
          <p className="my-4">We remove renovation debris across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>. Our service area runs from Hamilton to Ajax and north to Barrie. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Text photos to <strong>(905) 782-6332</strong>, email <strong>[info@durajunk.ca](mailto:info@durajunk.ca)</strong>, or <Link href="/contact" className="font-semibold underline">request a quote online</Link>. Open 8am–10pm, 7 days a week.</p>
          <p className="my-4">Hazardous waste is handled with licensed disposal partners.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
