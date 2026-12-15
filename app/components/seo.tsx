import Link from 'next/link'
import { MessageSquare, Phone } from 'lucide-react'
import QuoteSection from './QuoteSection'
import { EmailLink, PhoneLink, SmsLink } from './PhoneLink'
import { HOURS_LABEL, PHONE_E164, PHONE_PARENS, SERVICE_AREA, SMS_HREF, TEL_HREF } from '../lib/site'

export const CITIES: { name: string; href: string }[] = [
  { name: 'Toronto', href: '/service-areas/toronto' },
  { name: 'North York', href: '/service-areas/north-york' },
  { name: 'Etobicoke', href: '/service-areas/etobicoke' },
  { name: 'Mississauga', href: '/service-areas/mississauga' },
  { name: 'Brampton', href: '/service-areas/brampton' },
  { name: 'Vaughan', href: '/service-areas/vaughan' },
  { name: 'Oakville', href: '/service-areas/oakville' },
  { name: 'Milton', href: '/service-areas/milton' },
]

export function CityLinks({ skip }: { skip?: string }) {
  const cities = CITIES.filter((city) => city.href !== skip)
  return (
    <p className="text-gray-600 leading-relaxed">
      We work across{' '}
      {cities.map((city, i) => (
        <span key={city.href}>
          {i > 0 && (i === cities.length - 1 ? ' and ' : ', ')}
          <Link href={city.href} className="font-semibold underline underline-offset-2">{city.name}</Link>
        </span>
      ))}
      . {SERVICE_AREA}
    </p>
  )
}

export function ContactLine({ className = 'text-[#5E5650]' }: { className?: string }) {
  return (
    <p className={className}>
      Call or text for a quote:{' '}
      <PhoneLink className="font-bold underline underline-offset-2">{PHONE_PARENS}</PhoneLink>
      {' · '}
      <SmsLink className="font-bold underline underline-offset-2">Text {PHONE_PARENS}</SmsLink>
      {' · '}
      Email <EmailLink className="font-bold underline underline-offset-2" />
      {' · '}
      {HOURS_LABEL}
    </p>
  )
}

export function CallTextButtons({ quoteHref = '#quote' }: { quoteHref?: string }) {
  return (
    <div className="flex flex-col gap-3 max-w-xl">
      <p className="font-semibold">Call or text for a quote</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <a href={TEL_HREF} className="btn btn-red">
          <Phone className="w-5 h-5" aria-hidden="true" />
          Call {PHONE_PARENS}
        </a>
        <a href={SMS_HREF} className="btn btn-white">
          <MessageSquare className="w-5 h-5" aria-hidden="true" />
          Text a photo of your junk for an upfront quote
        </a>
      </div>
      <p className="text-sm text-[#5E5650]">
        <a href={quoteHref} className="font-semibold underline underline-offset-2">Get a quote</a>
        {' · '}
        {PHONE_PARENS}
        {' · '}
        {HOURS_LABEL}
      </p>
    </div>
  )
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="qas">
      {items.map(({ q, a }) => (
        <details key={q} open>
          <summary><h3>{q}</h3></summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  )
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

const PROVIDER = {
  '@type': 'LocalBusiness',
  '@id': 'https://durajunk.ca/#business',
  name: 'DuraJunk',
  url: 'https://durajunk.ca',
  telephone: PHONE_E164,
  email: 'info@durajunk.ca',
}

export function serviceSchema(opts: {
  id: string
  name: string
  serviceType: string
  url: string
  description: string
  area?: { '@type': string; name: string; containedInPlace?: { '@type': string; name: string } }
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': opts.id,
    name: opts.name,
    serviceType: opts.serviceType,
    url: opts.url,
    description: opts.description,
    provider: PROVIDER,
    areaServed: opts.area ?? [
      { '@type': 'City', name: 'Toronto' },
      { '@type': 'City', name: 'Scarborough' },
      { '@type': 'City', name: 'North York' },
      { '@type': 'City', name: 'Etobicoke' },
      { '@type': 'City', name: 'Mississauga' },
      { '@type': 'City', name: 'Brampton' },
      { '@type': 'City', name: 'Bolton' },
      { '@type': 'City', name: 'Vaughan' },
      { '@type': 'City', name: 'Richmond Hill' },
      { '@type': 'City', name: 'Markham' },
      { '@type': 'City', name: 'Aurora' },
      { '@type': 'City', name: 'Newmarket' },
      { '@type': 'City', name: 'Stouffville' },
      { '@type': 'City', name: 'Pickering' },
      { '@type': 'City', name: 'Ajax' },
      { '@type': 'City', name: 'Whitby' },
      { '@type': 'City', name: 'Oakville' },
      { '@type': 'City', name: 'Burlington' },
      { '@type': 'City', name: 'Milton' },
      { '@type': 'City', name: 'Hamilton' },
      { '@type': 'City', name: 'Barrie' },
      { '@type': 'City', name: 'Bradford' },
    ],
  }
}

export function PageEnd({
  heading,
  subheading,
  faqs,
  faqHeading = 'Questions',
}: {
  heading: string
  subheading: string
  faqs: { q: string; a: string }[]
  faqHeading?: string
}) {
  return (
    <>
      <section className="px-4 sm:px-6 py-16">
        <div className="max-w-3xl mx-auto">
          <span className="eyebrow">Questions</span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8">{faqHeading}</h2>
          <FaqList items={faqs} />
          <p className="text-[#5E5650] text-sm mt-8">
            Call or text for a quote. <PhoneLink className="font-semibold underline">{PHONE_PARENS}</PhoneLink>
            {' or '}
            <SmsLink className="font-semibold underline">text a photo of your junk for an upfront quote</SmsLink>.
          </p>
        </div>
      </section>
      <QuoteSection heading={heading} subheading={subheading} />
    </>
  )
}
