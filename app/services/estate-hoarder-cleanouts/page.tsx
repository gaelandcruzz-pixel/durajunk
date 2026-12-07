import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CallTextButtons, CityLinks, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { EMERGENCY_FEE, SERVICE_AREA } from '../../lib/site'

export const metadata: Metadata = {
  title: { absolute: 'Estate & Hoarder Cleanouts Toronto & GTA | DuraJunk' },
  description:
    'Respectful, discreet estate and hoarder cleanouts across Toronto & the GTA. We clear the home room by room and donate what we can. Call 905-782-6332.',
  alternates: { canonical: '/services/estate-hoarder-cleanouts' },
}

const faqs = [
  {
    q: 'Do I need to be there during the cleanout?',
    a: 'You or a family member should be there to point out what to remove and what to keep. If everything is being cleared, contact us and we will talk through access.',
  },
  {
    q: 'What if there are valuable items mixed in?',
    a: 'Go through the property before we arrive to set aside items of value. If we find something that looks important, we flag it before removing it.',
  },
  {
    q: 'Can you clear the whole property in one visit?',
    a: 'For most homes, we can clear everything in one or two visits. Very large properties may need another trip. We will say so when we quote the job.',
  },
  {
    q: 'Do you handle hoarding situations?',
    a: 'Yes. We work room by room, at a pace that suits you, with respect for the home and the people involved. Hazardous items are handled with licensed disposal partners. We do not take medical or biological waste in the household load.',
  },
  {
    q: 'How much does an estate cleanout cost?',
    a: `Pricing is based on volume, meaning how much space the contents take up in our truck. Call or text for a quote. Send photos or call or text for a clear price. The final price is confirmed on-site. ${SERVICE_AREA} ${EMERGENCY_FEE}`,
  },
]

const PHOTOS = [
  { src: '/images/jobs/IMG_6932.jpeg', alt: 'A full room before a DuraJunk estate cleanout', caption: 'Before a whole-home cleanout' },
  { src: '/images/jobs/IMG_6954.jpeg', alt: 'Furniture staged during a DuraJunk estate cleanout', caption: 'Sorted room by room' },
  { src: '/images/jobs/IMG_6994.jpeg', alt: 'A room left clear after a DuraJunk estate cleanout', caption: 'Left clear' },
]

export default function EstateHoarderPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/estate-hoarder-cleanouts#service',
        name: 'Estate and Hoarder Cleanouts',
        serviceType: 'Estate Cleanout',
        url: 'https://durajunk.ca/services/estate-hoarder-cleanouts',
        description: 'Respectful, discreet whole-home estate and hoarder cleanouts across Toronto and the GTA.',
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Estate and Hoarder Cleanouts', url: 'https://durajunk.ca/services/estate-hoarder-cleanouts' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Estate and hoarder cleanouts</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Estate and Hoarder Cleanouts in Toronto and the GTA</h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-6">Clearing a home after a loss, before a move into care, or when belongings have built up for years is hard enough without the lifting. DuraJunk handles estate and hoarder cleanouts across Toronto and the GTA with patience. We work at your pace, room by room.</p>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">A respectful approach</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>We follow your instructions about what stays and what goes.</li>
            <li>We work one room at a time so nothing gets rushed.</li>
            <li>Documents, photos and jewellery are set aside and pointed out before we remove anything nearby.</li>
          </ul>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">When families call</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>A family member has died and the property needs to be cleared</li>
            <li>A parent is moving into assisted living or long-term care</li>
            <li>An executor needs the home ready for sale</li>
            <li>You inherited a home and need it cleared before you move in or list it</li>
            <li>Belongings have built up and the home needs a careful cleanout</li>
          </ul>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">What&apos;s included</h2>
          <p>Furniture, appliances, clothing, kitchen contents, décor, and garage, basement, attic and storage contents. Carpet removal can be added. We leave the property broom-clean for a sale, new occupants or renovations.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">How it works</h2>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Call or text 905-782-6332, email info@durajunk.ca, or use the quote form. Photos help us see the size of the job.</li>
            <li>Pricing is based on volume. Call or text for a quote. {SERVICE_AREA}</li>
            <li>Family can set aside keepsakes, documents and valuables before we arrive.</li>
            <li>Our two-person crew works room by room and leaves the space broom-clean.</li>
          </ol>
          <p className="mt-3">Most homes take one or two visits. Very large properties may need more, and we say so when we quote.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Keep, donate, recycle</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>Keep heirlooms, photos and documents.</li>
            <li>Donate usable furniture, clothing, kitchenware, books and working electronics to local charities when we can.</li>
            <li>We haul what is broken or no longer needed. Appliances, electronics and scrap metal are recycled where facilities accept them.</li>
          </ul>
          <p className="mt-3">Hazardous items are handled with licensed disposal partners. Read <Link href="/blog/what-happens-to-your-junk" className="font-semibold underline">what happens to your junk</Link> and the <Link href="/blog/estate-cleanout-guide-brampton" className="font-semibold underline">estate cleanout guide</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">From recent cleanouts</h2>
          <div className="grid sm:grid-cols-3 gap-4 not-prose">
            {PHOTOS.map((photo) => (
              <figure key={photo.src} className="bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                <div className="relative h-40">
                  <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, 30vw" />
                </div>
                <figcaption className="p-3 text-sm">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Condos and houses</h2>
          <p>Downtown condos often need a service elevator and a loading-dock window. Tell us the booked time. Older houses with narrow stairs take longer for large furniture, and we plan that route. Related work: <Link href="/services/garage-basement-cleanout" className="font-semibold underline">garage and basement cleanouts</Link> and <Link href="/services/furniture-removal" className="font-semibold underline">furniture removal</Link>.</p>
        </section>
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Across the GTA</h2>
          <CityLinks />
        </section>
      </article>
      <PageEnd heading="Talk to us about the cleanout" subheading="Photos help. Call or text for a quote. The final price is confirmed on-site." faqs={faqs} />
    </main>
  )
}
