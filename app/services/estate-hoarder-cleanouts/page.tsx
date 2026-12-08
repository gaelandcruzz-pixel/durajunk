import type { Metadata } from 'next'
import Link from 'next/link'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: "Estate & Hoarder Cleanouts Toronto & GTA \\",
  description:
    "Respectful, discreet estate and hoarder cleanouts across Toronto & the GTA. We clear the home room by room and donate what we can. Call (905) 782-6332.",
  alternates: { canonical: '/services/estate-hoarder-cleanouts' },
}

const faqs = [
  {
    "q": "Do I need to be there during the cleanout?",
    "a": "No, the family doesn't need to be present, although it's preferred so you can point out what to remove and what to keep. If you can't be there, arrange access with us ahead of time."
  },
  {
    "q": "What if there are valuable items mixed in?",
    "a": "Go through the property before we arrive to set aside items of value. If we find something of potential value during the cleanout, we'll flag it before removing it."
  },
  {
    "q": "Can you clear the whole property in one visit?",
    "a": "For most homes, we can clear everything in one or two visits. Very large properties may need another trip. We'll give you a realistic assessment when we quote the job."
  },
  {
    "q": "Do you handle hoarding situations?",
    "a": "Yes, we take on hoarder cleanouts. We work room by room and at a pace that suits you, with respect for the home and the people involved."
  },
  {
    "q": "How much does an estate cleanout cost?",
    "a": "We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Pricing is based on volume, meaning how much space the contents take up in our truck. Sorting and sweeping can be included in the cleanout. We accept cash, credit, debit and e-transfer. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  }
]

export default function EstateHoarderCleanoutsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/estate-hoarder-cleanouts#service',
        name: "Estate and Hoarder Cleanouts in Toronto and the GTA",
        serviceType: "Estate and Hoarder Cleanouts in Toronto and the GTA",
        url: 'https://durajunk.ca/services/estate-hoarder-cleanouts',
        description: "Respectful, discreet estate and hoarder cleanouts across Toronto & the GTA. We clear the home room by room and donate what we can. Call (905) 782-6332.",
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Services", url: 'https://durajunk.ca/services' },
        { name: "Estate and Hoarder Cleanouts in Toronto and the GTA", url: 'https://durajunk.ca/services/estate-hoarder-cleanouts' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Service</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Estate and Hoarder Cleanouts in Toronto and the GTA</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">Clearing a home after a loss, before a move into care, or ahead of a sale is hard enough without the physical work of emptying every room. When belongings have built up over many years, it can feel even more overwhelming. DuraJunk handles estate and hoarder cleanouts across Toronto and the GTA with respect, patience and discretion. We work at your pace, room by room, and take care of the lifting, loading and hauling.</p>
          <p className="my-4"><strong>Call or text (905) 782-6332</strong> · <strong>Email [info@durajunk.ca](mailto:info@durajunk.ca)</strong> · Open 8am–10pm, 7 days a week</p>
          <p className="my-4"><a href="tel:9057826332" className="underline">Call (905) 782-6332</a> · <Link href="/contact" className="font-semibold underline">Get a Free Quote</Link></p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">A Respectful, Discreet Approach</h2>
          <p className="my-4">Every cleanout is different, and many involve a difficult time for a family. We treat the home and its contents with care:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>We follow your instructions about what stays and what goes.</li><li>We work through the home one room at a time, so nothing gets rushed.</li><li>If we come across something that looks important, such as documents, photos or jewellery, we set it aside and point it out before removing anything nearby.</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">When Families Call Us for a Cleanout</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>A family member has passed away and the property needs to be cleared</li><li>A parent or relative is moving into assisted living or long-term care</li><li>You're the executor of an estate and need to prepare the property for sale</li><li>You've inherited a home and need to clear it before moving in or listing it</li><li>Belongings have built up over the years and the home needs a careful, thorough cleanout</li><li>A landlord or property manager needs a unit cleared</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What's Included in an Estate or Hoarder Cleanout</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>All furniture: beds, dressers, sofas, tables, chairs and shelving</li><li>Appliances: fridges, stoves, washers, dryers and microwaves</li><li>Clothing and personal effects, bagged for donation or disposal</li><li>Kitchen contents, décor, lamps and household items</li><li>Garage, basement, attic and storage area contents</li><li>Carpet removal if needed (additional service)</li><li>Sorting and sweeping, when you want them included</li></ul>
          <p className="my-4">We leave the property broom-clean, ready for the next step, whether that's a sale, new occupants or renovations.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How the Cleanout Works</h2>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li><strong>Get in touch.</strong> Call or text (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>, or use our <Link href="/contact" className="font-semibold underline">quote form</Link>. Photos help us understand the size of the job.</li><li><strong>Get a quote.</strong> We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</li><li><strong>Sort what matters.</strong> Before the cleanout, family members can go through the home and set aside keepsakes, documents and valuables.</li><li><strong>We clear the home.</strong> Our two-person crew works room by room, removing what's going and leaving the space broom-clean.</li></ol>
          <p className="my-4">Most homes can be cleared in one or two visits. Very large properties may need more, and we'll give you a realistic assessment when we quote the job.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Keep, Donate, Recycle</h2>
          <p className="my-4">Sorting belongings into three groups makes the process easier:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Keep:</strong> Items with sentimental or financial value that family members want, such as heirlooms, photos and important documents.</li><li><strong>Donate:</strong> Salvageable furniture, clothing, kitchenware, books and working electronics. We donate and recycle salvageable items.</li><li><strong>Remove:</strong> Everything that's broken, worn out or no longer needed. This is what we haul away.</li></ul>
          <p className="my-4">Appliances, electronics and scrap metal are recycled wherever possible. What can't be donated or recycled goes to licensed disposal facilities. Read more about <Link href="/blog/what-happens-to-your-junk" className="font-semibold underline">what happens to your junk</Link>.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Estate Cleanouts in Toronto Condos and Houses</h2>
          <p className="my-4">Toronto estates range from downtown condo units to older detached homes with basements, attics and garages. In condos, a service elevator and loading dock booking is often required, so check with your building's concierge or property manager and tell us the booked window. In older houses, narrow stairs and tight hallways can make moving large furniture slower, and we'll plan the route accordingly.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Estate and Hoarder Cleanouts Across Toronto and the GTA</h2>
          <p className="my-4">We handle cleanouts across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>. Our service area runs from Hamilton to Ajax and north to Barrie. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Read our guide: <Link href="/blog/estate-cleanout-guide-brampton" className="font-semibold underline">The complete guide to estate cleanouts</Link>.</p>
          <p className="my-4">Call or text <strong>(905) 782-6332</strong>, email <strong>[info@durajunk.ca](mailto:info@durajunk.ca)</strong>, or <Link href="/contact" className="font-semibold underline">request a quote online</Link>. Open 8am–10pm, 7 days a week.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
