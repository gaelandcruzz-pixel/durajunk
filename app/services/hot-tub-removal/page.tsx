import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, PhoneLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { PHONE_DISPLAY } from '../../lib/site'

const DESCRIPTION =
  'Hot tub removal across Toronto and the GTA. We cut up and haul away above-ground and in-ground hot tubs, covers and decks. Free quote.'

export const metadata: Metadata = {
  title: { absolute: 'Hot Tub Removal Toronto & GTA | Cut-Up & Haul | DuraJunk' },
  description: DESCRIPTION,
  alternates: { canonical: '/services/hot-tub-removal' },
}

const faqs = [
  {
    q: 'How does hot tub removal work?',
    a: 'Send photos of the tub and the way out of your yard. We give a free quote before any work starts. Drain the tub and have the power disconnected, and we cut it up if needed, carry it out and haul it away. Same-day service is available within 100 km of Toronto.',
  },
  {
    q: 'Do I need to drain the hot tub first?',
    a: 'Yes. Drain it before we arrive, ideally the day before, so it can be moved or cut apart safely.',
  },
  {
    q: 'Do I need an electrician to disconnect it?',
    a: 'Most hot tubs are on a dedicated 240-volt circuit, so have a licensed electrician disconnect the power before removal.',
  },
  {
    q: "Can you remove a hot tub that's built into a deck, or an in-ground one?",
    a: 'Yes. We remove built-in and in-ground hot tubs and the decking around them. Send photos so we can plan the job.',
  },
  {
    q: 'Does the City of Toronto pick up hot tubs?',
    a: "No. Hot tubs aren't on the City's oversized and metal items list for curbside pickup.",
  },
]

export default function HotTubRemovalPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/hot-tub-removal#service',
        name: 'Hot Tub Removal in Toronto and the GTA',
        serviceType: 'Hot Tub Removal in Toronto and the GTA',
        url: 'https://durajunk.ca/services/hot-tub-removal',
        description: DESCRIPTION,
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: 'Hot Tub Removal in Toronto and the GTA', url: 'https://durajunk.ca/services/hot-tub-removal' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Service</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Hot Tub Removal in Toronto and the GTA</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">An old hot tub that&apos;s cracked, leaking or just sitting unused takes up a lot of backyard. It&apos;s also heavy and awkward to move, and it isn&apos;t something you can leave at the curb. DuraJunk removes hot tubs and spas from backyards and patios across Toronto and the GTA. Send us photos of the tub and the way out of your yard for a free quote, and we handle the dismantling and hauling.</p>
          <p className="my-4"><strong>Call or text <PhoneLink className="font-bold underline underline-offset-2" /></strong> · <strong>Email <EmailLink className="font-bold underline underline-offset-2" /></strong> · Open 8am–10pm, 7 days a week</p>
          <p className="my-4"><PhoneLink className="underline">Call {PHONE_DISPLAY}</PhoneLink> · <Link href="/contact" className="font-semibold underline">Get a Free Quote</Link></p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What&apos;s Included in Hot Tub Removal</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Cutting the hot tub into sections on site when it can&apos;t be carried out whole</li><li>Removing the cover, steps and cabinet panels</li><li>Carrying the pieces out of the backyard to the truck</li><li>Loading and hauling everything away</li><li>Leaving the spot clear</li></ul>
          <p className="my-4">DuraJunk already takes down and hauls away backyard structures such as wooden pergolas and garden trellises. See our <Link href="/services/demolition" className="font-semibold underline">demolition service</Link>, or look at examples on our <Link href="/jobs" className="font-semibold underline">jobs page</Link>.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Hot Tubs and Spa Items We Remove</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Above-ground hot tubs and spas</li><li>Hot tub covers and cover lifters</li><li>Hot tub steps and surrounding cabinet panels</li><li>Pumps, heaters and plumbing attached to the tub, once disconnected</li><li>Old deck boards or platforms around a built-in tub</li><li>In-ground hot tubs</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">In-ground and deck-built hot tubs</h2>
          <p className="my-4">Most hot tubs sit on a pad or a deck, but some are sunken into the ground or built into a deck. We remove those as well, including the decking or platform around them when you want it gone. If the tub is boxed in by a deck, some boards come up first, and we&apos;ll tell you before we start. Send photos of the tub, the gate or side passage and any steps, so we can plan how it comes out. See also <Link href="/services/demolition" className="font-semibold underline">demolition</Link> for sheds, decks, fences and pergolas.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How Hot Tub Removal Works</h2>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li><strong>Send photos.</strong> Text photos of the hot tub, the gate or side passage it has to come through, any steps, and where a truck can park to <PhoneLink className="font-bold underline underline-offset-2" />, or email <EmailLink className="font-bold underline underline-offset-2" />.</li><li><strong>Get a quote.</strong> We give you a quote before any work starts. Call or text <PhoneLink className="font-bold underline underline-offset-2" /> for a free quote. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</li><li><strong>Prepare the tub.</strong> Drain the tub and have the power disconnected (see below).</li><li><strong>We dismantle and haul it away.</strong> We take the tub apart as needed, carry the pieces out and load the truck.</li></ol>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Before We Arrive: Drain and Disconnect</h2>
          <p className="my-4">Two things need to happen before a hot tub can be moved:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Drain the water.</strong> A full tub is far too heavy to move or cut safely. Drain it ahead of time, ideally the day before.</li><li><strong>Disconnect the power.</strong> Most hot tubs are wired to a dedicated 240-volt circuit. Have a licensed electrician disconnect it before removal.</li><li><strong>Set aside spa chemicals.</strong> Leftover hot tub chemicals are household hazardous waste. Toronto residents can drop them off at a City Drop-Off Depot.</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Access Matters: Gates, Decks and Backyards</h2>
          <p className="my-4">Hot tubs are fairly standard in size. What changes from job to job is getting the tub out:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Gate width:</strong> If the gate or side passage is narrow, the tub usually has to be cut into sections before it can be carried out.</li><li><strong>Steps and level changes:</strong> Deck stairs or a drop between the yard and the driveway add carrying.</li><li><strong>Sunken or built-in tubs:</strong> If the tub is set into a deck, some of the decking may need to come up first.</li></ul>
          <p className="my-4">Photos of the tub and the route out help us give you an accurate price.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Why You Can&apos;t Leave a Hot Tub at the Curb</h2>
          <p className="my-4">The City of Toronto&apos;s oversized and metal items list covers things like furniture, mattresses, appliances and storage sheds set out beside the garbage bin, but not hot tubs. Source: <a href="https://www.toronto.ca/services-payments/recycling-organics-garbage/houses/oversized-metal-items/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Oversized &amp; Metal Items</a>. That leaves taking it apart yourself and making trips to a drop-off depot, or having it removed.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Hot tub disposal rules by city</h2>
          <ul className="list-disc pl-5 space-y-2 my-4">
            <li><strong>Toronto:</strong> hot tubs aren&apos;t on the City&apos;s oversized and metal items list, so they can&apos;t go out as curbside bulk items.</li>
            <li><strong>Hamilton:</strong> the City will collect a hot tub only if it&apos;s cut into pieces smaller than 4 ft by 2 ft and booked as part of the City&apos;s four-item bulk pickup. We cut it up and take it away. See <Link href="/service-areas/hamilton" className="font-semibold underline">junk removal in Hamilton</Link>.</li>
            <li><strong>Peel (Brampton and Mississauga):</strong> a fibreglass or plastic hot tub can go out for curbside garbage only if it&apos;s cut into pieces under 20 kg and no larger than 1.2 m (4 ft) by 60 cm (2 ft). Otherwise it goes to a Community Recycling Centre as garbage, and the Region charges a disposal fee. We take the tub from your yard. See <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link> and <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>.</li>
          </ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where Hot Tub Materials Go</h2>
          <p className="my-4">Hot tub shells are typically made of acrylic or fibreglass, with wood or composite cabinets and metal pumps and heaters. Scrap metal can be recycled. We donate and recycle salvageable materials, and what can&apos;t be donated or recycled goes to licensed disposal facilities.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Hot Tub Removal Across Toronto and the GTA</h2>
          <p className="my-4">We remove hot tubs across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>. Our service area runs from Hamilton to Ajax and north to Barrie. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Text photos to <strong><PhoneLink className="font-bold underline underline-offset-2" /></strong>, email <strong><EmailLink className="font-bold underline underline-offset-2" /></strong>, or <Link href="/contact" className="font-semibold underline">request a quote online</Link>. Open 8am–10pm, 7 days a week.</p>
          <p className="my-4">Hazardous waste is handled with licensed disposal partners.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} faqHeading="Questions about hot tub removal" />
    </main>
  )
}
