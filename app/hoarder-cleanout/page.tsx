import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, Phone } from 'lucide-react'
import QuoteSection from '../components/QuoteSection'
import { PhoneLink, SmsLink } from '../components/PhoneLink'
import { PHONE_DISPLAY, TEL_HREF } from '../lib/site'

export const metadata: Metadata = {
  title: 'Hoarder, Large & Estate Cleanouts in the GTA',
  description:
    'Discreet hoarder, large, and estate cleanouts across Brampton and the GTA. We sort, load, and haul at your pace. Call or text 905-782-6332.',
  alternates: { canonical: '/hoarder-cleanout' },
}

const faq = [
  {
    q: 'Will the crew rush us or decide what goes?',
    a: 'No. You tell us what stays and what goes. We work room by room, at a pace that fits the home, and we stop if you want to look at something again.',
  },
  {
    q: 'How do you price a large or estate cleanout?',
    a: 'Send photos or walk us through the space. We confirm an upfront price before any loading starts. Large homes sometimes take more than one visit, and we say so before we book.',
  },
  {
    q: 'What happens to items that are still usable?',
    a: 'Usable furniture, household goods, and clothing can be set aside for donation. The rest is recycled where facilities accept it. You choose what is donated.',
  },
  {
    q: 'How are hazardous items handled?',
    a: 'Hazardous items are handled with licensed disposal partners. Paint, solvents, propane, and similar materials are not thrown in with household junk.',
  },
  {
    q: 'Which cities do you cover?',
    a: 'Brampton, Mississauga, Toronto, Vaughan, Oakville, Milton, Etobicoke, and North York. If you are elsewhere in the GTA, call and we will tell you if we can come.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
}

const PHOTOS = [
  {
    src: '/images/jobs/IMG_6932.jpeg',
    alt: 'A full living room before a DuraJunk estate cleanout in the GTA',
    caption: 'Before a whole-home cleanout',
  },
  {
    src: '/images/jobs/IMG_6954.jpeg',
    alt: 'Furniture staged for removal during a DuraJunk cleanout',
    caption: 'Sorted and staged, room by room',
  },
  {
    src: '/images/jobs/IMG_6994.jpeg',
    alt: 'An empty room with the original floor visible after junk removal',
    caption: 'The same kind of room, cleared',
  },
]

export default function HoarderCleanoutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-3xl mx-auto">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">
            Large, estate, and hoarder cleanouts
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            A careful cleanout, at your pace
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            When a home, estate, or apartment holds more than one truck can take,
            we help you clear it without a scene. Two people, a private quote, and
            time to decide what stays.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={TEL_HREF}
              className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black px-6 py-4 rounded-xl font-bold hover:bg-yellow-300"
            >
              <Phone className="w-5 h-5" />
              Call {PHONE_DISPLAY}
            </a>
            <SmsLink className="inline-flex items-center justify-center gap-2 bg-[#f76a00] text-black px-6 py-4 rounded-xl font-bold hover:bg-[#ff8c3a]">
              Text photos for a quote
            </SmsLink>
          </div>
          <p className="text-gray-400 text-sm mt-6">
            <Link href="/pricing" className="underline underline-offset-4">Minimum load from $100</Link>
            . Large cleanouts are priced from photos before we start.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">What this visit is for</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Families book us after a death, a move, or years of things accumulating
            until rooms are hard to use. We also clear storage units and houses that
            need more than a single appliance pickup. The work is the same either way:
            listen, sort, load, and leave the space usable.
          </p>
          <ul className="space-y-3">
            {[
              'Whole-home and estate cleanouts',
              'Apartments and condos where access is tight',
              'Garages, basements, and spare rooms that filled up over time',
              'More than one visit when the home needs it',
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-gray-700">
                <CheckCircle2 className="w-5 h-5 text-yellow-500 mt-0.5 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-gray-50 px-4 sm:px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-3">From recent cleanouts</h2>
          <p className="text-gray-600 mb-8 max-w-2xl">
            These are our own jobs in the GTA. Every home is different. The photos
            show the kind of work, not a promise about your rooms.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {PHOTOS.map(({ src, alt, caption }) => (
              <figure key={src} className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
                <div className="relative h-56">
                  <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
                <figcaption className="p-4 text-sm font-medium">{caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Hazardous items</h2>
          <p className="text-gray-600 leading-relaxed">
            Hazardous items are handled with licensed disposal partners. That includes
            paint, solvents, chemicals, and compressed gas. We do not mix those in
            with ordinary household loads. If you are unsure about an item, point it
            out and we will tell you whether it can come with us.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Questions</h2>
          <div className="space-y-4">
            {faq.map(({ q, a }) => (
              <div key={q} className="bg-white border border-gray-100 rounded-2xl p-6">
                <h3 className="font-bold mb-2">{q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
          <p className="text-gray-600 text-sm mt-8">
            Call <PhoneLink className="font-semibold underline">{PHONE_DISPLAY}</PhoneLink>
            {' '}or <SmsLink className="font-semibold underline">text photos for a quote</SmsLink>.
            Service areas are listed on the{' '}
            <Link href="/service-areas" className="font-semibold underline">areas page</Link>.
          </p>
        </div>
      </section>

      <QuoteSection
        heading="Request a private cleanout quote"
        subheading="Tell us the city and what the space is like. Photos help. We reply with a price before we book the crew."
      />
    </main>
  )
}
