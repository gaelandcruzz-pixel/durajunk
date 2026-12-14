import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, PhoneLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { PHONE_DISPLAY } from '../../lib/site'

const DESCRIPTION =
  'Construction and renovation debris removed across Toronto and the GTA: drywall, lumber, tile, concrete and brick. We do the loading. Free quote.'

export const metadata: Metadata = {
  title: { absolute: 'Construction Debris Removal Toronto & GTA | DuraJunk' },
  description: DESCRIPTION,
  alternates: { canonical: '/services/construction-debris-removal' },
}

const faqs = [
  {
    q: 'What counts as construction or renovation debris?',
    a: 'Drywall, plaster, lumber, tile, flooring, cabinets, old fixtures, doors, windows, and bags of mixed renovation waste. We also take concrete, brick, soil and stone.',
  },
  {
    q: 'Do you take concrete, brick and soil?',
    a: "Yes. The City of Toronto's Drop-Off Depots don't accept them, so many homeowners are stuck. Send photos so we can plan the load.",
  },
  {
    q: 'Does the City of Toronto pick up renovation waste at the curb?',
    a: "No. The City's oversized-item list doesn't cover construction and renovation material. Residents are directed to a Drop-Off Depot or a private company.",
  },
  {
    q: 'Do you remove asbestos?',
    a: 'No. If you suspect asbestos, a licensed contractor needs to test and remove it before we haul debris from that area.',
  },
  {
    q: 'Do I need to load anything myself?',
    a: 'No. We carry it out from wherever it is, load it and haul it away.',
  },
  {
    q: 'Can you come the same day?',
    a: `Often, yes. Same-day service is available anywhere within 100 km of Toronto. Call or text ${PHONE_DISPLAY} early in the day.`,
  },
]

export default function ConstructionDebrisRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/construction-debris-removal#service',
        name: 'Construction and Renovation Debris Removal in Toronto and the GTA',
        serviceType: 'Construction and Renovation Debris Removal in Toronto and the GTA',
        url: 'https://durajunk.ca/services/construction-debris-removal',
        description: DESCRIPTION,
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Construction and Renovation Debris Removal in Toronto and the GTA', url: 'https://durajunk.ca/services/construction-debris-removal' },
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
        <p className="my-4">The reno is done, but the drywall offcuts, torn-out tile and old cabinets are still in the garage. DuraJunk removes construction and renovation debris from homes, condos and job sites across Toronto and the GTA. Text photos to <PhoneLink className="font-bold underline underline-offset-2" /> for a free quote. We carry it out, load it and haul it away, and we can often do it the same day.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What counts as construction and renovation debris</h2>
        <p className="my-4">Anything left behind when a space is gutted, renovated or finished:</p>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li>Drywall, plaster and lath</li>
          <li>Lumber, framing offcuts, trim and baseboards</li>
          <li>Ceramic and porcelain tile</li>
          <li>Old flooring: hardwood, laminate, vinyl plank, carpet and underpad</li>
          <li>Kitchen and bathroom cabinets, vanities and countertops</li>
          <li>Old toilets, sinks and bathtubs</li>
          <li>Doors, windows and frames</li>
          <li>Insulation (non-asbestos)</li>
          <li>Mixed bags and boxes of renovation waste</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Concrete, brick, soil and stone</h2>
        <p className="my-4">Heavy material is where most people get stuck. We take concrete, brick, soil and stone along with the rest of the load, so you don&apos;t have to split the job between a bin, a truck and a depot. Tell us roughly how much there is when you send photos so we can plan the truck.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">We load it, you don&apos;t rent a bin</h2>
        <p className="my-4">A bin works if you want to fill it yourself over several weeks. If you&apos;d rather have one visit at the end of the project, that&apos;s what we do. We go room by room, carry everything out from basements, upper floors and condo units, and leave the space clear. If a shed, deck or fence has to come down first, see our <Link href="/services/demolition" className="font-semibold underline">demolition service</Link>.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What the City of Toronto won&apos;t pick up</h2>
        <p className="my-4">In Toronto, construction and renovation waste such as drywall, lumber, cabinets, tile, doors and bathtubs isn&apos;t collected as a curbside oversized item. The City points residents to a Drop-Off Depot or a private company, and the depots don&apos;t accept concrete, brick, soil, stone or asphalt. We take those, and we come to you. Sources: City of Toronto, <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">Oversized and Metal Items</a> and <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/drop-off-depots/accepted-items/" className="underline" target="_blank" rel="noopener noreferrer">Items Accepted at Drop-Off Depots</a>.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Jobs we clear</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li>Kitchen, bathroom and basement renovations</li>
          <li>Post-demolition cleanup</li>
          <li>Contractors who need a haul-away at the end of a project</li>
          <li>Landlords and property managers turning over a unit</li>
          <li>Condo renovations (we can provide a certificate of insurance, and we are $2M insured)</li>
          <li>Pre-sale cleanups and flips</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What we can&apos;t take</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Asbestos-containing materials.</strong> Homes built before 1990 can have asbestos in floor tiles, ceiling tiles, insulation or pipe wrap. If you suspect it, have it tested and removed by a licensed abatement contractor first.</li>
          <li><strong>Lead paint debris</strong> that hasn&apos;t been properly contained.</li>
          <li><strong>Hazardous waste</strong> such as paint, solvents and chemicals. Toronto residents can take these to a City Drop-Off Depot.</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How it works</h2>
        <ol className="list-decimal pl-5 space-y-2 my-4">
          <li><strong>Send photos.</strong> Text <PhoneLink className="font-bold underline underline-offset-2" />, email <EmailLink className="font-bold underline underline-offset-2" /> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. Tell us what the material is and where it sits.</li>
          <li><strong>Get a free quote.</strong> We quote before any work starts.</li>
          <li><strong>Pick a time.</strong> Same-day service is available anywhere within 100 km of Toronto. We take calls and texts from 8am to 10pm, 7 days a week.</li>
          <li><strong>We load and haul.</strong> We accept cash, credit, debit and e-transfer.</li>
        </ol>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where we haul from</h2>
        <p className="my-4">We clear renovation debris across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/scarborough" className="font-semibold underline">Scarborough</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/markham" className="font-semibold underline">Markham</Link>, <Link href="/service-areas/pickering" className="font-semibold underline">Pickering</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>, and out to Uxbridge and other towns within 100 km of Toronto. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} faqHeading="Questions about construction debris removal" />
    </main>
  )
}
