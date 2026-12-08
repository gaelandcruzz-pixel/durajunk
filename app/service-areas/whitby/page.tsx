import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: "Junk Removal Whitby | Furniture & Appliances | DuraJunk" },
  description:
    "Whitby junk removal from downtown and Port Whitby to Brooklin. Furniture, appliances and cleanouts. Call or text for a free quote.",
  alternates: { canonical: '/service-areas/whitby' },
}

const faqs = [
  {
    "q": "How do I book large-item pickup in Whitby?",
    "a": "Whitby runs its own Special Collection program. You book it in advance through the Waste Buddy app or the Town's booking tool, and bulky items can't be set out unless a Special Collection is scheduled."
  },
  {
    "q": "How much does Whitby's large-item collection cost?",
    "a": "The Town of Whitby charges a fee for up to 12 bulky and metal items. Porcelain items and electronic waste are collected free. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Is Whitby's large-item collection available in November?",
    "a": "No. The Town says its Special (large-item) Collections program is paused throughout November every year, and booking dates become available again in early December."
  },
  {
    "q": "Does Whitby collect renovation debris?",
    "a": "No. The Town lists construction and renovation waste, such as bricks, concrete and drywall, among the things its special collections program doesn't collect."
  },
  {
    "q": "Do you offer same-day junk removal in Whitby?",
    "a": "Yes, we offer same-day service. Text us photos early in the day to ask about a same-day pickup in Whitby."
  }
]

export default function WhitbyPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/service-areas/whitby#service',
        name: "Junk Removal in Whitby",
        serviceType: "Junk Removal",
        url: 'https://durajunk.ca/service-areas/whitby',
        description: "Whitby junk removal from downtown and Port Whitby to Brooklin. Furniture, appliances and cleanouts. Call or text for a free quote.",
        area: { '@type': 'City', name: "Whitby" },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Service Areas", url: 'https://durajunk.ca/service-areas' },
        { name: "Junk Removal in Whitby", url: 'https://durajunk.ca/service-areas/whitby' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">whitby</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Junk Removal in Whitby</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Whitby lies on Lake Ontario just east of Ajax, with a historic downtown, the harbour area of Port Whitby and the growing community of Brooklin in the north. DuraJunk serves Whitby as part of our service area, which runs from Hamilton to Ajax and north to Barrie. We remove furniture, appliances, renovation debris and household clutter, and we offer same-day service. Text photos to (905) 782-6332 for a free quote.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Whitby neighbourhoods and communities</h3>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Downtown Whitby</strong>, the historic centre with older homes and shops</li><li><strong>Port Whitby</strong>, near the harbour on the lake</li><li><strong>Pringle Creek and Lynde Creek</strong>, established residential areas</li><li><strong>Williamsburg and Taunton North</strong>, newer subdivisions with many family homes</li><li><strong>Brooklin</strong>, a growing community in north Whitby with its own village centre</li></ul>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Older downtown homes and newer subdivisions</h3>
          <p className="my-4"><strong>Downtown and Port Whitby.</strong> Older houses near downtown often have basements and garages where belongings collect over the years. When these homes change hands, clearing out the contents can be a job on its own. Our <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate and hoarder cleanouts</Link> handle whole-house jobs and leave the property broom-clean.</p>
          <p className="my-4"><strong>Newer areas like Williamsburg and Taunton North.</strong> Newer homes tend to have finished basements and double garages, and renovations and furniture upgrades come with old items to get rid of. <Link href="/services/garage-basement-cleanout" className="font-semibold underline">Garage and basement cleanouts</Link> clear these spaces in one visit.</p>
          <p className="my-4"><strong>Brooklin.</strong> Brooklin has grown quickly, and moves into new homes bring packaging, old furniture and appliances being replaced. We can clear leftover packaging and old items from your new home or your previous one.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Whitby's own large-item collection</h3>
          <p className="my-4">Unlike Ajax and Pickering, where Durham Region collects large items, Whitby runs its own Special Collection program, and it works differently:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>You have to book it.</strong> Bulky items can't be set out unless a Special Collection is scheduled in advance. Bookings are made through the Waste Buddy app or the Town's booking tool. (<a href="https://www.whitby.ca/services-and-payments/garbage-and-recycling/large-item-pick-up-and-special-collections/" className="underline" target="_blank" rel="noopener noreferrer">Town of Whitby: Large Item Pick-Up and Special Collections</a>)</li><li><strong>There's a fee.</strong> The Town charges <strong>a fee for up to 12 bulky and metal items</strong>. Porcelain items such as toilets and electronic waste are collected free. (<a href="https://www.whitby.ca/services-and-payments/garbage-and-recycling/large-item-pick-up-and-special-collections/" className="underline" target="_blank" rel="noopener noreferrer">Town of Whitby: Large Item Pick-Up and Special Collections</a>)</li><li><strong>Weight limit.</strong> The Town's guidelines say to keep items <strong>under 20 kg each</strong>. (<a href="https://www.whitby.ca/services-and-payments/garbage-and-recycling/large-item-pick-up-and-special-collections/" className="underline" target="_blank" rel="noopener noreferrer">Town of Whitby: Large Item Pick-Up and Special Collections</a>)</li><li><strong>Seasonal pause.</strong> Every year, the program is <strong>paused throughout November</strong>, and booking dates become available again in early December. (<a href="https://www.whitby.ca/services-and-payments/garbage-and-recycling/large-item-pick-up-and-special-collections/" className="underline" target="_blank" rel="noopener noreferrer">Town of Whitby: Large Item Pick-Up and Special Collections</a>)</li><li><strong>Renovation waste isn't accepted.</strong> Construction and renovation waste such as bricks, concrete and drywall is on the list of things the program doesn't collect. (<a href="https://www.whitby.ca/services-and-payments/garbage-and-recycling/large-item-pick-up-and-special-collections/" className="underline" target="_blank" rel="noopener noreferrer">Town of Whitby: Large Item Pick-Up and Special Collections</a>)</li></ul>
          <p className="my-4">Heavy furniture, a renovation clean-up or a November move can all fall outside what the Town's program covers. We carry items out from inside your home, whatever they weigh, and haul them away.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Junk removal services in Whitby</h3>
          <p className="my-4">Whitby residents can book <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link> for sofas, dressers and dining sets, <Link href="/services/appliance-removal" className="font-semibold underline">appliance removal</Link> for fridges, stoves, washers and dryers, and <Link href="/services/mattress-removal" className="font-semibold underline">mattress removal</Link>. Renovation leftovers are covered by <Link href="/services/construction-debris-removal" className="font-semibold underline">construction debris removal</Link>. For backyards, we offer <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link> and <Link href="/services/demolition" className="font-semibold underline">demolition</Link>, where we take apart old sheds, decks, fences and pergolas.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Pricing and booking</h3>
          <p className="my-4">We price by volume, based on how much space your items take up in our truck. We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We accept cash, credit, debit and e-transfer.</p>
          <p className="my-4">Booking is easy: text photos to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a> or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. We're available 8am–10pm, 7 days a week, and DuraJunk is $2M insured.</p>
          <h3 className="text-xl font-bold text-gray-900 mt-6 mb-2">Nearby service areas</h3>
          <p className="my-4">Whitby is just east of <Link href="/service-areas/ajax" className="font-semibold underline">Ajax</Link>, with <Link href="/service-areas/pickering" className="font-semibold underline">Pickering</Link> further west. See <Link href="/service-areas" className="font-semibold underline">all service areas</Link>.</p>
          <p className="my-4"><strong>Got junk in Whitby?</strong> Call or text photos to (905) 782-6332 or email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
