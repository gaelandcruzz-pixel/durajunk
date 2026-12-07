import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, CityLinks, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: 'Mattress Removal Toronto & GTA | Mattress Pickup | DuraJunk' },
  description:
    'Need an old mattress gone? DuraJunk carries mattresses and box springs out of homes and condos across Toronto & the GTA. Text photos for an upfront price.',
  alternates: { canonical: '/services/mattress-removal' },
}

const faqs = [
  {
    q: 'How much does mattress removal cost?',
    a: 'Pricing is based on volume. Call or text for a quote. Adding a box spring, bed frame or other items to the same pickup is quoted with the load. Text us a photo. The final price is confirmed on-site. Emergency appointments have an extra fee, disclosed after an in-person inspection.',
  },
  {
    q: 'Can I put a mattress out for City of Toronto pickup?',
    a: 'If you live in a house with City curbside collection, yes. Mattresses are picked up as oversized items beside your garbage bin on garbage day. Condo and apartment buildings with private collection are not eligible.',
  },
  {
    q: 'Do you remove box springs and bed frames too?',
    a: 'Yes. We remove mattresses, box springs, bed frames and full bedroom sets.',
  },
  {
    q: 'Will my mattress be recycled?',
    a: 'We process mattresses through mattress recyclers when available. Mattresses in good, clean condition may sometimes be donated.',
  },
  {
    q: 'Can you remove a mattress from a condo?',
    a: 'Yes. If your building requires a service elevator or loading dock booking, reserve it first and tell us the window.',
  },
]

export default function MattressRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/mattress-removal#service',
        name: 'Mattress Removal',
        serviceType: 'Mattress Removal',
        url: 'https://durajunk.ca/services/mattress-removal',
        description: 'Mattress, box spring and bed frame removal from homes and condos across Toronto and the GTA.',
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Mattress Removal', url: 'https://durajunk.ca/services/mattress-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Mattress removal</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Mattress Removal in Toronto and the GTA</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">Old mattresses are awkward to move and hard to get down a narrow staircase. DuraJunk removes mattresses, box springs and bed frames from homes, condos and apartments across Toronto and the GTA.</p>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What we take</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Twin, double, queen and king mattresses</li>
            <li>Box springs, foundations, bed frames and headboards</li>
            <li>Futons, sofa bed mattresses and crib mattresses</li>
            <li>A full bedroom set in the same pickup</li>
          </ul>
          <p className="mt-3">We carry the mattress out, haul it away, and send it to a mattress recycler when one is available. Other items can ride along.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Tight stairs and condos</h2>
          <p>Clear the path before we arrive. Standing a mattress on its side helps it through doorways. Tell us if you&apos;re in a condo so we can plan around the service elevator.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Toronto disposal rules</h2>
          <p>Houses with City collection can set mattresses and box springs beside the bin on garbage day. Residents can also drop mattresses off for a fee at Commissioners (400 Commissioners Street) or Dufferin (35 Vanley Crescent). Condos on private collection aren&apos;t eligible for City pickup. If the mattress is upstairs, in a basement, or you need it gone on a set day, we carry it out.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Where mattresses go</h2>
          <p>Steel springs, foam and fabric can be recovered. When available, we use mattress recyclers. Most charities only take mattresses that are clean and free of pests, so most replacements can&apos;t be donated. Please tell us before we arrive if a mattress has bed bugs so we can tell you whether we can take it. The City asks residents to wrap infested mattresses in plastic before setting them out.</p>
          <p className="mt-3">More in <Link href="/blog/mattress-disposal-brampton" className="font-semibold underline">mattress disposal in Brampton and the GTA</Link>. A bedroom clearout often sits inside an <Link href="/services/estate-hoarder-cleanouts" className="font-semibold underline">estate cleanout</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Across the GTA</h2>
          <CityLinks />
          <p className="mt-4">Related: <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>.</p>
        </section>
      </article>
      <PageEnd heading="Need a mattress removed?" subheading="Text a photo for a fast quote. Call or text for a quote. The final price is confirmed on-site." faqs={faqs} />
    </main>
  )
}
