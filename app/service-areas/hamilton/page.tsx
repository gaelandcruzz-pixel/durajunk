import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, PhoneLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { PHONE_DISPLAY } from '../../lib/site'

const DESCRIPTION = `Hamilton junk removal from the lower city and Mountain to Dundas, Ancaster and Stoney Creek. Same-day service, free quote. Text ${PHONE_DISPLAY}.`

export const metadata: Metadata = {
  title: { absolute: 'Junk Removal Hamilton & Dundas | Same-Day | DuraJunk' },
  description: DESCRIPTION,
  alternates: { canonical: '/service-areas/hamilton' },
}

const faqs = [
  {
    q: 'Does the City of Hamilton pick up appliances?',
    a: "No. The City doesn't pick up appliances or scrap metal. Residents can drop them off free at a Community Recycling Centre, or we can pick them up from inside your home.",
  },
  {
    q: 'How many bulk items will the City of Hamilton collect?',
    a: 'A maximum of four items per booking, each no heavier than 90 kg (200 lb) and no longer than 1.2 m (4 ft). Online requests are collected on your collection day in two weeks.',
  },
  {
    q: "Can townhomes book Hamilton's online bulk pickup?",
    a: 'No. The program is limited to single-family homes with 5 units or fewer.',
  },
  {
    q: 'Do you serve Dundas, Ancaster and Stoney Creek?',
    a: "Yes. They're part of Hamilton, and all of Hamilton is inside our 100 km service area. Same-day service is available.",
  },
  {
    q: 'Do you offer same-day junk removal in Hamilton?',
    a: `Yes. Call or text ${PHONE_DISPLAY} early in the day to check same-day availability for your address.`,
  },
  {
    q: 'Can you remove a mattress or hot tub in Hamilton?',
    a: 'Yes. We take mattresses, box springs and hot tubs. Send photos for a free quote.',
  },
]

export default function HamiltonPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/hamilton#service',
        name: 'Junk Removal in Hamilton',
        serviceType: 'Junk Removal',
        url: 'https://durajunk.ca/service-areas/hamilton',
        description: DESCRIPTION,
        area: { '@type': 'City', name: 'Hamilton' },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Service Areas', url: 'https://durajunk.ca/service-areas' },
        { name: 'Junk Removal in Hamilton', url: 'https://durajunk.ca/service-areas/hamilton' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">hamilton</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Hamilton</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
        <p className="my-4">Hamilton stretches from the harbour and the lower city up the Escarpment to the Mountain, and out to Dundas, Ancaster, Stoney Creek and Waterdown. DuraJunk serves all of it, as part of a service area that reaches 100 km from Toronto. We haul away furniture, appliances, mattresses, renovation debris and household clutter, and same-day service is available. Text photos to <PhoneLink className="font-bold underline underline-offset-2" /> for a free quote.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Hamilton neighbourhoods and communities we serve</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Downtown and Central Hamilton:</strong> older brick homes, apartment buildings and converted lofts, near James Street North and the Hamilton GO Centre</li>
          <li><strong>Durand, Kirkendall and Locke Street:</strong> established lower-city neighbourhoods with older houses, narrow stairs and small yards</li>
          <li><strong>Westdale:</strong> older family homes and student rentals near McMaster University</li>
          <li><strong>The Mountain:</strong> large residential areas on top of the Escarpment, from Concession Street to Upper James</li>
          <li><strong>Stoney Creek:</strong> east Hamilton along the lake and up the Mountain, near Eastgate Square</li>
          <li><strong>Dundas, Ancaster and Waterdown:</strong> older village cores and newer subdivisions in the west and north end</li>
          <li><strong>Binbrook:</strong> a growing community in the south</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Older homes, student rentals and newer subdivisions</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>Older lower-city houses.</strong> Homes in Durand, Kirkendall and downtown often have basements and tight staircases, so getting a heavy sofa or fridge out takes planning. We handle the lifting. Renovation leftovers such as plaster, old flooring and cabinets also need a way off the property, because the City doesn&apos;t collect construction materials like brick, concrete and drywall at the curb. We take those, see <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>.</li>
          <li><strong>Student rentals near Westdale.</strong> At the end of a lease, landlords and tenants are left with mattresses, futons and small appliances. <Link href="/services/mattress-removal" className="font-semibold underline">Mattress removal</Link> and <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link> cover these turnovers.</li>
          <li><strong>Newer communities on the Mountain, in Waterdown and Binbrook.</strong> Garages and finished basements fill up over time. Our <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> clear them in one visit.</li>
        </ul>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Dundas, Ancaster and Stoney Creek</h2>
        <p className="my-4">Dundas, Ancaster and Stoney Creek are part of the City of Hamilton, so the same bulk-pickup rules apply, but the properties can look different. In Dundas and Ancaster, older homes near the village cores and larger lots mean sheds, decks and outbuildings alongside the house. In Stoney Creek, newer subdivisions mean garages, basements and move-in leftovers. Families clearing a loved one&apos;s home in any of them can call us for an <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate cleanout</Link>. We also remove old sheds and decks, see <Link href="/services/demolition" className="font-semibold underline">demolition</Link>.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Hamilton&apos;s bulk pickup rules</h2>
        <ul className="list-disc pl-5 space-y-2 my-4">
          <li><strong>You have to book it.</strong> Bulk pickup is requested online or by calling 905-546-2489. Online requests are collected on your collection day in two weeks.</li>
          <li><strong>Four items per booking,</strong> each no heavier than 90 kg (200 lb) and no longer than 1.2 m (4 ft).</li>
          <li><strong>Eligibility.</strong> The program is limited to single-family homes with 5 units or fewer. Townhomes can&apos;t use the online bulk pickup service.</li>
          <li><strong>Mattresses and box springs</strong> must be wrapped and sealed in plastic. <strong>Hot tubs</strong> must be cut into pieces smaller than 4 ft by 2 ft.</li>
          <li><strong>Appliances and scrap metal</strong> aren&apos;t picked up by the City. Residents can drop them off free at a Community Recycling Centre.</li>
          <li><strong>Construction materials</strong> such as brick, concrete and drywall aren&apos;t picked up by the City.</li>
        </ul>
        <p className="my-4">Source: City of Hamilton, <a href="https://www.hamilton.ca/home-neighbourhood/garbage-recycling/garbage-bulk-items/bulk-items-and-furniture" className="underline" target="_blank" rel="noopener noreferrer">Bulk Items and Furniture</a>; <a href="https://www.hamilton.ca/home-neighbourhood/garbage-recycling/waste-recycling-facilities/appliances-and-scrap-metal" className="underline" target="_blank" rel="noopener noreferrer">Appliances and Scrap Metal</a>; <a href="https://www.hamilton.ca/home-neighbourhood/garbage-recycling/garbage-bulk-items/garbage" className="underline" target="_blank" rel="noopener noreferrer">Garbage</a>.</p>
        <p className="my-4">If you live in a townhome, want a fridge gone without a trip to a recycling centre, or have more than four items, we carry everything out from inside your home and load it in one visit.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Appliance and mattress removal in Hamilton</h2>
        <p className="my-4">Because the City doesn&apos;t collect appliances, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> is one of the most common calls from Hamilton. We take fridges, freezers, stoves, washers, dryers and water heaters. For <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>, we take the mattress and box spring from any floor of the home. Hot tubs? We cut them up and take them away, see <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link>.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Junk removal services in Hamilton</h2>
        <p className="my-4">Furniture, mattresses, appliances, <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris</Link>, garage and basement cleanouts, <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link>, hot tubs and demolition. We also remove carpet and clear storage units. We donate and recycle salvageable items.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How booking works</h2>
        <p className="my-4">Text photos to <PhoneLink className="font-bold underline underline-offset-2" />, email <EmailLink className="font-bold underline underline-offset-2" /> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. We give a free quote before any work starts and answer 8am to 10pm, 7 days a week. We accept cash, credit, debit and e-transfer. We&apos;re licensed and $2M insured.</p>
        <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Nearby service areas</h2>
        <p className="my-4">Hamilton is west of <Link href="/service-areas/burlington" className="font-semibold underline">Burlington</Link>, with <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link> further along the QEW and Highway 403. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} faqHeading="Questions about junk removal in Hamilton" />
    </main>
  )
}
