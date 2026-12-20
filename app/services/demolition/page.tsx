import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: 'Demolition Toronto & GTA | DuraJunk' },
  description:
    "Shed, deck, fence or pergola coming down? DuraJunk handles demolition and removal across Toronto & the GTA. Call or text for a free quote.",
  alternates: { canonical: '/services/demolition' },
}

const faqs = [
  {
    "q": "How much does shed, deck or fence demolition cost?",
    "a": "We give you a quote before any work starts. Call or text (416) 848-5846 for a free quote. Send photos of the structure and the access to it so we can quote accurately. We accept cash, credit, debit and e-transfer. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Do you haul away the materials after demolition?",
    "a": "Yes. We take the structure down and haul all of the material away, leaving the spot clear."
  },
  {
    "q": "Do I need a permit to demolish a shed or deck?",
    "a": "It depends on the structure and your municipality. The City of Toronto says a building permit is required to demolish or remove all, or a portion of, a building, so check with your local building department before the work starts."
  },
  {
    "q": "Do I need utility locates before posts or footings are removed?",
    "a": "If the job involves digging, yes. Ontario One Call (now Ontario Dig Authority) says locates are required for any project that breaks ground, and asks for a locate request at least 5 business days before digging at a single address."
  },
  {
    "q": "Can you take down a structure that's attached to my house?",
    "a": "Yes. For example, we took down an old wooden trellis fixed along the side of a Brampton home, taking it apart board by board and pulling it away from the brick."
  },
  {
    "q": "Do you offer same-day demolition?",
    "a": "Yes. Same-day service is available anywhere within 100 km of Toronto. Call or text us early in the day to ask about same-day availability."
  }
]

export default function DemolitionPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/demolition#service',
        name: "Shed, Deck, Fence and Pergola Demolition in Toronto and the GTA",
        serviceType: "Shed, Deck, Fence and Pergola Demolition in Toronto and the GTA",
        url: 'https://durajunk.ca/services/demolition',
        description: "Shed, deck, fence or pergola coming down? DuraJunk handles demolition and removal across Toronto & the GTA. Call or text for a free quote.",
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Services", url: 'https://durajunk.ca/services' },
        { name: "Shed, Deck, Fence and Pergola Demolition in Toronto and the GTA", url: 'https://durajunk.ca/services/demolition' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Service</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Shed, Deck, Fence and Pergola Demolition in Toronto and the GTA</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">An old shed that's leaning, a deck with soft boards, a fence that's lost a few panels. DuraJunk handles demolition and removal of backyard structures across Toronto and the GTA. We take the structure down on site, carry the pieces out and haul everything away, so you're left with a clear space.</p>
          <p className="my-4"><strong>Call or text (416) 848-5846</strong> · <strong>Email <EmailLink className="font-bold underline underline-offset-2" /></strong> · Open 8am–10pm, 7 days a week</p>
          <p className="my-4"><a href="tel:4168485846" className="underline">Call (416) 848-5846</a> · <Link href="/contact" className="font-semibold underline">Get a Free Quote</Link></p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What's Included in Our Demolition Service</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Taking the structure apart on site, board by board or section by section</li><li>Pulling panels, posts and framing away from houses, fences and garden beds</li><li>Carrying the pieces out to the truck through gates, side passages or the house</li><li>Loading and hauling all of the material away</li><li>Leaving the spot clear</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Structures We Demolish and Remove</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Sheds:</strong> wood, metal and resin garden sheds</li><li><strong>Decks:</strong> backyard decks, deck boards, railings and stairs</li><li><strong>Fences:</strong> fence sections, panels and posts</li><li><strong>Pergolas:</strong> wooden pergolas over patios and garden beds</li><li><strong>Trellises:</strong> garden trellises and screens, including ones fixed along the side of a house</li><li>Gazebos and similar backyard structures</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Real Demolition Jobs</h2>
          <p className="my-4">See how we handle structure removal on our <Link href="/jobs" className="font-semibold underline">jobs page</Link>:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><Link href="/jobs/pergola-removal-brampton" className="font-semibold underline">Wooden Pergola Removal in Brampton</Link>: an old painted wooden pergola sat over a garden bed. We dismantled it on site, stacked the boards on the interlock and hauled every piece away, including the posts, beams, painted lumber and hardware.</li><li><Link href="/jobs/trellis-removal-brampton" className="font-semibold underline">Garden Trellis Teardown &amp; Removal in Brampton</Link>: we took an old painted wooden trellis apart board by board, pulled it away from the brick, and loaded all of the lumber so nothing was left leaning against the house.</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How Demolition Works</h2>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li><strong>Send photos.</strong> Text photos of the structure, the access to it (gates, side passages, steps) and where a truck can park to (416) 848-5846, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>, or use our <Link href="/contact" className="font-semibold underline">quote form</Link>.</li><li><strong>Get a quote.</strong> We give you a quote before any work starts. Call or text for a free quote.</li><li><strong>Sort out permits and locates.</strong> If the job involves digging out posts or footings, or your municipality requires a demolition permit, check before the work starts (see below).</li><li><strong>Pick a time.</strong> We offer same-day and next-day service anywhere within 100 km of Toronto.</li><li><strong>We take it down and haul it away.</strong> We dismantle the structure, load the truck and clear the spot.</li></ol>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Before Demolition: Permits and Utility Locates</h2>
          <p className="my-4">A little checking ahead of time keeps a teardown simple.</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Building permits.</strong> The City of Toronto says a building permit is required to "demolish or remove all, or a portion of a building" (<a href="https://www.toronto.ca/services-payments/building-construction/building-permit/before-you-apply-for-a-building-permit/when-do-i-need-a-building-permit/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – When Do I Need a Building Permit?</a>). Rules differ between municipalities, so check with your local building department if you're unsure whether your shed, deck or other structure needs a permit to come down.</li><li><strong>Fences.</strong> In Toronto, only fences around private swimming pools need a permit; other fences on private property don't (<a href="https://www.toronto.ca/city-government/by-laws-municipal-code/bylaw-enforcement/fences/" className="underline" target="_blank" rel="noopener noreferrer">City of Toronto – Fences</a>).</li><li><strong>Utility locates.</strong> If posts, footings or anchors have to be dug out, underground lines need to be located first. Ontario One Call, now operating as Ontario Dig Authority, says locates are "required for any project that breaks ground, no matter the size or depth of the excavation", and asks people to submit a locate request at least 5 business days before digging at a single address (<a href="https://ontariodigauthority.ca/locates-overview/" className="underline" target="_blank" rel="noopener noreferrer">Ontario Dig Authority – Locates Overview</a>). Some private lines, such as electrical lines to sheds, need a separate private locate.</li></ul>
          <p className="my-4">DuraJunk handles both the teardown and the disposal, so you don't need a second company for the debris. We're $2M insured, and we've been serving the GTA since 2017.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where the Demolition Materials Go</h2>
          <p className="my-4">We donate and recycle salvageable materials, including scrap metal. What can't be donated or recycled goes to licensed disposal facilities. Read more about <Link href="/blog/what-happens-to-your-junk" className="font-semibold underline">what happens to your junk</Link>.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Demolition Across Toronto and the GTA</h2>
          <p className="my-4">We handle demolition across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/scarborough" className="font-semibold underline">Scarborough</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/markham" className="font-semibold underline">Markham</Link>, <Link href="/service-areas/richmond-hill" className="font-semibold underline">Richmond Hill</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>. Our service area runs from Hamilton to Ajax and north to Barrie. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Leftover renovation debris? See <Link href="/services/construction-debris-removal" className="font-semibold underline">construction and renovation debris removal</Link>. Need an old hot tub gone? See <Link href="/services/hot-tub-removal" className="font-semibold underline">hot tub removal</Link>.</p>
          <p className="my-4">Text photos to <strong>(416) 848-5846</strong>, email <strong><EmailLink className="font-bold underline underline-offset-2" /></strong>, or <Link href="/contact" className="font-semibold underline">request a quote online</Link>. Open 8am–10pm, 7 days a week.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
