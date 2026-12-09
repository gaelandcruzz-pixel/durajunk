import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { CheckCircle2, MapPin, Phone } from 'lucide-react'
import YouTubeShort from '../../components/YouTubeShort'
import QuoteSection from '../../components/QuoteSection'
import { SmsLink } from '../../components/PhoneLink'
import { JOB_VIDEOS, getJobVideo, videoSchema } from '../../data/videos'

const BASE = 'https://durajunk.ca'

export const dynamicParams = false

export function generateStaticParams() {
  return JOB_VIDEOS.map((v) => ({ slug: v.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const v = getJobVideo(slug)
  if (!v) return {}
  return {
    title: v.title,
    description: `${v.summary} Same-day junk removal in ${v.city} — call 905-782-6332.`,
    alternates: { canonical: `/jobs/${v.slug}` },
    openGraph: {
      url: `/jobs/${v.slug}`,
      images: [{ url: `/images/videos/${v.id}.jpg`, width: 540, height: 960, alt: v.title }],
    },
  }
}

export default async function JobPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const v = getJobVideo(slug)
  if (!v) notFound()

  const phone = '905-782-6332'
  const others = JOB_VIDEOS.filter((o) => o.slug !== v.slug).slice(0, 3)
  const cityHref = `/service-areas/${v.city.toLowerCase().replace(/\s+/g, '-')}`

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema(v, BASE)) }}
      />

      <section className="px-4 sm:px-6 py-16 md:py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-[minmax(0,360px)_1fr] gap-10 md:gap-16 items-start">
          <div className="max-w-[360px] w-full mx-auto">
            <YouTubeShort id={v.id} title={v.title} priority sizes="(max-width: 768px) 90vw, 360px" />
          </div>

          <div>
            <Link href="/jobs" className="text-sm text-gray-500 hover:text-yellow-600">← All jobs</Link>
            <div className="flex items-center gap-2 mt-5 mb-3 text-sm">
              <span className="inline-flex items-center gap-1 text-gray-500">
                <MapPin className="w-3.5 h-3.5" />
                <Link href={cityHref} className="hover:text-yellow-600">{v.city}</Link>
              </span>
              <span className="text-yellow-600 font-medium bg-yellow-50 border border-yellow-100 px-2.5 py-0.5 rounded-full text-xs">
                {v.service}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">{v.title}</h1>

            <div className="space-y-4 text-gray-600 leading-relaxed mb-8">
              {v.body.map((p) => <p key={p}>{p}</p>)}
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 mb-8">
              <h2 className="font-bold mb-4">What we removed</h2>
              <ul className="grid sm:grid-cols-2 gap-2">
                {v.removed.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-yellow-500 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-black text-white rounded-2xl p-7">
              <h2 className="text-xl font-bold mb-2">Got a job like this in {v.city}?</h2>
              <p className="text-gray-400 text-sm mb-5">Text us photos and get an upfront price — same-day service available.</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${phone.replace(/-/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black px-6 py-3.5 rounded-xl font-bold hover:bg-yellow-300 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call {phone}
                </a>
                <SmsLink className="inline-flex items-center justify-center bg-[#f76a00] text-black px-6 py-3.5 rounded-xl font-bold hover:bg-[#ff8c3a] transition-colors">
                  Text photos for a quote
                </SmsLink>
                <a
                  href="#quote"
                  className="inline-flex items-center justify-center border border-white/20 px-6 py-3.5 rounded-xl font-bold hover:bg-white/10 transition-colors"
                >
                  Get a Free Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-gray-50 px-4 sm:px-6 py-16">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8">More recent jobs</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {others.map((o) => (
                <Link key={o.id} href={`/jobs/${o.slug}`} className="group">
                  <div className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-black">
                    <Image
                      src={`/images/videos/${o.id}.jpg`}
                      alt={o.title}
                      fill
                      sizes="(max-width: 768px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <p className="font-bold text-sm mt-3 group-hover:text-yellow-600 transition-colors">{o.title}</p>
                  <p className="text-xs text-gray-500">{o.city}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <QuoteSection heading={`Get a Quote for a Similar ${v.city} Job`} />
    </main>
  )
}
