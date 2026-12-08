import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: "Mattress Removal Toronto & GTA \\",
  description:
    "Need an old mattress gone? DuraJunk carries mattresses and box springs out of homes and condos across Toronto & the GTA. Text photos for a free quote.",
  alternates: { canonical: '/services/mattress-removal' },
}

const faqs = [
  {
    "q": "How much does mattress removal cost?",
    "a": "We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Pricing is based on volume, meaning how much space your items take up in our truck. We accept cash, credit, debit and e-transfer. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Can I put a mattress out for City of Toronto pickup?",
    "a": "If you live in a house with City curbside collection, yes. Mattresses are picked up as oversized items beside your garbage bin on garbage day. Condo and apartment buildings with private collection aren't eligible."
  },
  {
    "q": "Do you remove box springs and bed frames too?",
    "a": "Yes. We remove mattresses, box springs, bed frames and full bedroom sets."
  },
  {
    "q": "Will my mattress be recycled?",
    "a": "We process mattresses through mattress recyclers when available. Mattresses in good, clean condition may sometimes be donated."
  },
  {
    "q": "Can you remove a mattress from a condo?",
    "a": "Yes. If your building requires a service elevator or loading dock booking, reserve it first and tell us the window."
  }
]

export default function MattressRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/mattress-removal#service',
        name: "Mattress Removal in Toronto and the GTA",
        serviceType: "Mattress Removal in Toronto and the GTA",
        url: 'https://durajunk.ca/services/mattress-removal',
        description: "Need an old mattress gone? DuraJunk carries mattresses and box springs out of homes and condos across Toronto & the GTA. Text photos for a free quote.",
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Services", url: 'https://durajunk.ca/services' },
        { name: "Mattress Removal in Toronto and the GTA", url: 'https://durajunk.ca/services/mattress-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Service</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Mattress Removal in Toronto and the GTA</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">Old mattresses are awkward. They're too big for a car, heavy to carry alone, and hard to get down a narrow staircase. DuraJunk removes mattresses, box springs and bed frames from homes, condos and apartments across Toronto and the GTA. Text us a photo for a free quote, and we handle the carrying and hauling.</p>
          <p className="my-4"><strong>Call or text (905) 782-6332</strong> · <strong>Email [info@durajunk.ca](mailto:info@durajunk.ca)</strong> · Open 8am–10pm, 7 days a week</p>
          <p className="my-4"><a href="tel:9057826332" className="underline">Call (905) 782-6332</a> · <Link href="/contact" className="font-semibold underline">Get a Free Quote</Link></p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What's Included in Mattress Removal</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Carrying the mattress out from the bedroom, basement or condo unit</li><li>Loading and hauling it away</li><li>Recycling mattresses through mattress recyclers when available</li><li>Adding other items, such as a bed frame, dresser or boxes, to the same pickup</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Mattresses and Bedding We Remove</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Twin, double, queen and king mattresses</li><li>Box springs and foundations</li><li>Bed frames and headboards</li><li>Futons and sofa bed mattresses</li><li>Crib mattresses</li><li>Adjustable bed bases</li><li>Full bedroom sets: mattress, box spring, frame and dresser</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How Mattress Removal Works</h2>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li><strong>Send photos.</strong> Text a photo of the mattress to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>, or use our <Link href="/contact" className="font-semibold underline">quote form</Link>. Mention the floor and any stairs or elevators.</li><li><strong>Get a quote.</strong> We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</li><li><strong>Pick a time.</strong> We offer same-day and next-day pickup.</li><li><strong>We remove it.</strong> Our two-person crew carries the mattress out, loads it and takes it away.</li></ol>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Getting a Mattress Out of a Tight Space</h2>
          <p className="my-4">Narrow hallways, tight staircases and small condo elevators make mattress removal tricky. A few things help:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Clear the path before the crew arrives. Furniture in the hallway slows the job.</li><li>Standing a mattress on its side makes it easier to get through doorways.</li><li>Tell us if you're in a condo so we can plan around your building's service elevator booking.</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Mattress Disposal Rules in Toronto</h2>
          <p className="my-4">For houses with City of Toronto curbside collection, mattresses and box springs are on the City's list of oversized items picked up beside the garbage bin on garbage collection day, with no appointment or garbage tag needed. Residents can also drop off mattresses for a fee at the Commissioners Transfer Station (400 Commissioners Street) or the Dufferin Transfer Station (35 Vanley Crescent, North York). Condo and apartment buildings that use private waste collection aren't eligible for City oversized-item pickup. Sources: <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Oversized &amp; Metal Items</a>, <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/drop-off-depots/accepted-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Items Accepted at Drop-Off Depots</a> and <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/apartments-condos-co-ops/opt-in-or-out-of-city-collection-services/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Opt In or Out of City Collection Services</a>.</p>
          <p className="my-4">If you live in a house, can carry the mattress to the curb and can wait for collection day, City pickup is a free option. DuraJunk is the easier choice when the mattress is upstairs, in a basement or in a condo, or when you need it gone on a set day.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where Old Mattresses Go</h2>
          <p className="my-4">Mattresses are highly recyclable. Steel springs, foam and fabric can be recovered and turned into new materials. When available, we process mattresses through mattress recyclers. Donation is sometimes possible, but most charities only accept mattresses that are clean, free of stains or tears, and free of pests or odour, so most mattresses being replaced can't be donated.</p>
          <p className="my-4"><strong>Bed bugs:</strong> We remove mattresses with bed bugs. Please tell us before we arrive so we can plan the pickup. The City asks residents to wrap infested mattresses completely in plastic before setting them out.</p>
          <p className="my-4">Read more: <Link href="/blog/mattress-disposal-brampton" className="font-semibold underline">Mattress disposal in Brampton and the GTA</Link>.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Common Reasons People Book Mattress Removal</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>A new mattress is being delivered and the old one has to go</li><li>Moving out of a condo or apartment before a lease ends</li><li>Clearing a bedroom during a renovation, downsizing or move</li><li>Emptying a basement or spare room of stored mattresses</li><li>Clearing a home as part of an <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate cleanout</Link></li></ul>
          <p className="my-4">If you're replacing a bed, we can take the mattress, box spring, frame and other bedroom furniture in the same pickup.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Mattress Removal Across Toronto and the GTA</h2>
          <p className="my-4">We remove mattresses across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>. Our service area runs from Hamilton to Ajax and north to Barrie. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Text a photo to <strong>(905) 782-6332</strong>, email <strong>[info@durajunk.ca](mailto:info@durajunk.ca)</strong>, or <Link href="/contact" className="font-semibold underline">request a quote online</Link>. Open 8am–10pm, 7 days a week.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
