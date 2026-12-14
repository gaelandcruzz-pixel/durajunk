import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink } from '../../components/PhoneLink'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'

export const metadata: Metadata = {
  title: { absolute: 'Garage & Basement Cleanouts Toronto & GTA | DuraJunk' },
  description:
    "Reclaim your garage or basement. DuraJunk clears years of stored junk across Toronto & the GTA and hauls it away. Text photos for a free quote.",
  alternates: { canonical: '/services/garage-basement-cleanout' },
}

const faqs = [
  {
    "q": "How much does a garage or basement cleanout cost?",
    "a": "We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. Pricing is based on volume, meaning how much space your items take up in our truck. We accept cash, credit, debit and e-transfer. Emergency appointments have an extra fee, disclosed after an in-person inspection."
  },
  {
    "q": "Do you carry items up from the basement?",
    "a": "Yes. We carry items out from basements, including up the stairs. Let us know about stairs and access when you send photos."
  },
  {
    "q": "Can you remove old tires or concrete?",
    "a": "Yes. We remove old tires, as well as concrete, patio stones, brick and soil."
  },
  {
    "q": "What items can't you take from a garage?",
    "a": "We can't take hazardous waste such as paint, solvents, chemicals and pesticides, propane tanks or compressed gas cylinders, or asbestos-containing materials."
  },
  {
    "q": "Do you sort through what's there?",
    "a": "Yes. We confirm with you what goes and what stays. Setting up a \"keep\" zone before we arrive makes this quick and clear."
  }
]

export default function GarageBasementCleanoutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd data={serviceSchema({
        id: 'https://durajunk.ca/services/garage-basement-cleanout#service',
        name: "Garage and Basement Cleanouts in Toronto and the GTA",
        serviceType: "Garage and Basement Cleanouts in Toronto and the GTA",
        url: 'https://durajunk.ca/services/garage-basement-cleanout',
        description: "Reclaim your garage or basement. DuraJunk clears years of stored junk across Toronto & the GTA and hauls it away. Text photos for a free quote.",
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: "Services", url: 'https://durajunk.ca/services' },
        { name: "Garage and Basement Cleanouts in Toronto and the GTA", url: 'https://durajunk.ca/services/garage-basement-cleanout' },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Service</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">Garage and Basement Cleanouts in Toronto and the GTA</h1>
          <ContactLine className="text-gray-300 mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">Garages and basements are where things go when there's no better place for them: old furniture, boxes, broken tools, bikes, paint-splattered shelves, and bags of "we'll deal with it later." When later finally comes, DuraJunk clears it out. We handle garage and basement cleanouts across Toronto and the GTA, from a single corner to a fully packed space. Text us photos for a free quote, and we do the lifting, loading and hauling.</p>
          <p className="my-4"><strong>Call or text (905) 782-6332</strong> · <strong>Email <EmailLink className="font-bold underline underline-offset-2" /></strong> · Open 8am–10pm, 7 days a week</p>
          <p className="my-4"><a href="tel:9057826332" className="underline">Call (905) 782-6332</a> · <Link href="/contact" className="font-semibold underline">Get a Free Quote</Link></p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What's Included in a Garage or Basement Cleanout</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Sorting through the space with you to confirm what goes and what stays</li><li>Carrying items out of the garage or up from the basement</li><li>Loading and hauling everything away</li><li>Donating and recycling salvageable items</li><li>Leaving the space clear</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What We Remove from Garages and Basements</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Old furniture, mattresses and box springs</li><li>Old appliances, including basement fridges and freezers</li><li>Broken shelving and storage units</li><li>Old bikes, exercise equipment and sporting goods</li><li>Power tools, old tools and scrap metal</li><li>Lumber scraps and renovation debris</li><li>Boxes, bags and loose household junk</li><li>Old car parts and accessories</li><li>Concrete, patio stones, brick and soil</li><li>Old tires</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How a Garage or Basement Cleanout Works</h2>
          <ol className="list-decimal pl-5 space-y-2 my-4"><li><strong>Send photos.</strong> Text photos of the space to (905) 782-6332, email <a href="mailto:info@durajunk.ca" className="underline">info@durajunk.ca</a>, or use our <Link href="/contact" className="font-semibold underline">quote form</Link>. Take a few shots from different angles so we can see how full it is.</li><li><strong>Get a quote.</strong> We give you a quote before any work starts. Call or text (905) 782-6332 for a free quote. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</li><li><strong>Pick a time.</strong> We offer same-day and next-day pickup.</li><li><strong>We clear it out.</strong> We remove everything that's going and leave the space clear for you to use again.</li></ol>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How to Prepare for Your Cleanout</h2>
          <p className="my-4">A little prep makes the job faster:</p>
          <ul className="list-disc pl-5 space-y-2 my-4"><li><strong>Do a quick first pass.</strong> For each item, ask whether you've used it in the last couple of years or would buy it again. If not, it's probably going.</li><li><strong>Create a "keep" zone.</strong> Move anything you're keeping to one spot, such as a corner or the driveway, so it isn't removed by mistake.</li><li><strong>Clear a path.</strong> Even a narrow walkway to the back of the garage or basement helps the crew reach everything.</li><li><strong>Set aside hazardous items.</strong> Old paint, solvents, pesticides, fuel and propane tanks need to go through household hazardous waste channels, not a junk removal truck.</li><li><strong>Open the garage door</strong> before the crew arrives.</li></ul>
          <p className="my-4">More tips: <Link href="/blog/garage-cleanout-tips-brampton" className="font-semibold underline">How to prepare for a garage cleanout</Link>.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Garage and Basement Cleanouts in Toronto</h2>
          <p className="my-4">Toronto homes come with their own challenges. Many older houses have steep, narrow basement stairs or basement access through an exterior side door. Detached garages may sit at the back of the property, down a laneway. Some condos and townhouses have storage lockers rather than a garage or basement. Send photos of the stairs, access and parking, and we'll plan the job around them.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Common Reasons for a Garage or Basement Cleanout</h2>
          <ul className="list-disc pl-5 space-y-2 my-4"><li>Getting ready to sell or list a home</li><li>Making room for a car, a workshop or a new project</li><li>Finishing a basement or starting a renovation</li><li>Moving, downsizing or clearing out after a tenant moves out</li><li>Seasonal clearing of stored items, tools and sporting equipment</li></ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Where Your Garage and Basement Junk Goes</h2>
          <p className="my-4">We donate and recycle salvageable items, such as usable furniture, household goods and working equipment. Appliances go to licensed appliance recyclers, electronics are recycled through Ontario's electronic stewardship program, and scrap metal goes to metal recyclers. What can't be donated or recycled goes to licensed disposal facilities. Read more about <Link href="/blog/what-happens-to-your-junk" className="font-semibold underline">what happens to your junk</Link>.</p>
          <p className="my-4">See a real job: <Link href="/jobs/backyard-cleanout-toronto" className="font-semibold underline">Backyard junk cleanout in Toronto</Link>.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Garage and Basement Cleanouts Across Toronto and the GTA</h2>
          <p className="my-4">We clear garages and basements across <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link>, <Link href="/service-areas/north-york" className="font-semibold underline">North York</Link>, <Link href="/service-areas/etobicoke" className="font-semibold underline">Etobicoke</Link>, <Link href="/service-areas/mississauga" className="font-semibold underline">Mississauga</Link>, <Link href="/service-areas/brampton" className="font-semibold underline">Brampton</Link>, <Link href="/service-areas/vaughan" className="font-semibold underline">Vaughan</Link>, <Link href="/service-areas/oakville" className="font-semibold underline">Oakville</Link> and <Link href="/service-areas/milton" className="font-semibold underline">Milton</Link>. Our service area runs from Hamilton to Ajax and north to Barrie. We serve up to 100 km from Toronto, with same-day service available anywhere in that area.</p>
          <p className="my-4">Text photos to <strong>(905) 782-6332</strong>, email <strong><EmailLink className="font-bold underline underline-offset-2" /></strong>, or <Link href="/contact" className="font-semibold underline">request a quote online</Link>. Open 8am–10pm, 7 days a week.</p>
          <p className="my-4">Hazardous waste is handled with licensed disposal partners.</p>
      </article>
      <PageEnd heading="Call or text for a quote" subheading="Send photos and we confirm the price on-site before we start." faqs={faqs} />
    </main>
  )
}
