import type { Metadata } from 'next'
import Link from 'next/link'
import { EmailLink, PhoneLink, SmsLink } from '../../components/PhoneLink'
import JobFootageCards from '../../components/JobFootageCards'
import { CallTextButtons, ContactLine, JsonLd, PageEnd, breadcrumbSchema, faqSchema, serviceSchema } from '../../components/seo'
import { DUMP_TRAILER_FOOTAGE } from '../../data/job-footage'

const PAGE_PATH = '/services/dump-trailer-rental'
const PAGE_URL = 'https://durajunk.ca/services/dump-trailer-rental'
const PAGE_TITLE = 'Dump Trailer Rental in Toronto and the GTA'
const PAGE_DESCRIPTION =
  'DuraJunk drops off and picks up a 6x12 dump trailer in Toronto and the GTA. You don\'t tow it. Call or text 905-782-6332 for a quote.'

export const metadata: Metadata = {
  title: 'Dump Trailer Rental Toronto & GTA',
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: 'website',
    siteName: 'DuraJunk',
    url: PAGE_PATH,
    images: [{ url: '/images/jobs/IMG_6993.jpeg', width: 1600, height: 1200, alt: 'DuraJunk — Brampton & GTA' }],
  },
}

const faqs = [
  {
    q: 'Do I have to tow the dump trailer?',
    a: 'No. DuraJunk drops off and picks up the trailer. You don\'t tow anything.',
  },
  {
    q: 'What are the dump trailer specs?',
    a: 'The trailer is 6x12 ft with 6 ft walls, about 16 cubic yards, and carries up to 14,000 lbs.',
  },
  {
    q: 'How long can I rent the trailer?',
    a: 'Rental length is flexible. Call or text 905-782-6332 and tell us the dates you need.',
  },
  {
    q: 'Can I put concrete, soil or shingles in the trailer?',
    a: 'Yes, at extra cost. Call or text for a quote.',
  },
  {
    q: 'How much does a dump trailer rental cost?',
    a: 'Call or text for a quote.',
  },
  {
    q: 'Do you offer same-day drop-off, and what are your hours?',
    a: 'Same-day service where available, anywhere within 100 km of Toronto. Hours are 8am–10pm, 7 days. There\'s currently one trailer. Limited availability, book early.',
  },
  {
    q: 'What isn\'t allowed in the trailer?',
    a: 'Hazardous materials aren\'t accepted.',
  },
]

export default function DumpTrailerRentalPage() {
  return (
    <main className="min-h-screen text-[#17120F]">
      <JsonLd data={serviceSchema({
        id: `${PAGE_URL}#service`,
        name: PAGE_TITLE,
        serviceType: 'Dump trailer rental',
        url: PAGE_URL,
        description: PAGE_DESCRIPTION,
        area: { '@type': 'AdministrativeArea', name: 'Toronto and the GTA within 100 km' },
      })} />
      <JsonLd data={breadcrumbSchema([
        { name: 'Home', url: 'https://durajunk.ca/' },
        { name: 'Services', url: 'https://durajunk.ca/services' },
        { name: PAGE_TITLE, url: PAGE_URL },
      ])} />
      <JsonLd data={faqSchema(faqs)} />
      <section className="page-hero">
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow">Service</p>
          <h1 className="page-h1">{PAGE_TITLE}</h1>
          <ContactLine className="mb-6" />
          <CallTextButtons />
        </div>
      </section>
      <article className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-gray-700 leading-relaxed">
          <p className="my-4">DuraJunk drops off a dump trailer and picks it up when you are done. You don&apos;t tow anything. The trailer is 6x12 ft with 6 ft walls, about 16 cubic yards, and carries up to 14,000 lbs. Rental length is flexible. Limited availability, book early.</p>
          <p className="my-4"><strong>Call or text <PhoneLink className="underline">905-782-6332</PhoneLink></strong> · <strong>Email <EmailLink className="underline" /></strong> · 8am–10pm, 7 days</p>
          <p className="my-4"><PhoneLink className="underline">Call 905-782-6332</PhoneLink> · <SmsLink className="font-semibold underline">Text 905-782-6332</SmsLink> · <Link href="/contact" className="font-semibold underline">Call or text for a quote</Link></p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">How Dump Trailer Rental Works</h2>
          <ol className="list-decimal pl-5 space-y-2 my-4">
            <li><strong>Call, text, or send the form.</strong> Call or text <PhoneLink className="underline">905-782-6332</PhoneLink>, or use the <Link href="/contact" className="font-semibold underline">quote form</Link>. Tell us where the trailer should go.</li>
            <li><strong>We drop it off.</strong> DuraJunk drops off the trailer. You don&apos;t tow anything.</li>
            <li><strong>You load it.</strong> Rental length is flexible. Heavy materials (concrete, soil, shingles) are at extra cost.</li>
            <li><strong>We pick it up.</strong> DuraJunk picks the trailer up when you&apos;re done.</li>
          </ol>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Dump Trailer Specs</h2>
          <ul className="list-disc pl-5 space-y-2 my-4">
            <li>6x12 ft</li>
            <li>6 ft walls</li>
            <li>About 16 cubic yards</li>
            <li>Carries up to 14,000 lbs</li>
          </ul>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">What You Can Put in It</h2>
          <p className="my-4">Heavy materials (concrete, soil, shingles) are at extra cost. Call or text for a quote.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Service Area and Hours</h2>
          <p className="my-4">DuraJunk drops off and picks up the trailer anywhere within 100 km of Toronto, including <Link href="/service-areas/toronto" className="font-semibold underline">Toronto</Link> and the GTA. Same-day service where available. Hours are 8am–10pm, 7 days. There&apos;s currently one trailer. Limited availability, book early.</p>
          <h2 className="text-3xl font-bold text-gray-900 mt-10 mb-4">Book a Dump Trailer</h2>
          <p className="my-4">Call or text for a quote. <PhoneLink className="underline">Call 905-782-6332</PhoneLink> · <SmsLink className="font-semibold underline">Text 905-782-6332</SmsLink> · <Link href="/contact" className="font-semibold underline">Call or text for a quote</Link></p>
      </article>
      <section className="px-4 sm:px-6 pb-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-6">See the trailer in action</h2>
          <JobFootageCards videos={DUMP_TRAILER_FOOTAGE} />
        </div>
      </section>
      <PageEnd heading="Call or text for a quote" subheading="Limited availability, book early." faqs={faqs} />
    </main>
  )
}
