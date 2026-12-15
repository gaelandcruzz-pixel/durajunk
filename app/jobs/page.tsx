import type { Metadata } from 'next'
import Link from 'next/link'
import { CirclePlay, MapPin, Phone } from 'lucide-react'
import YouTubeShort from '../components/YouTubeShort'
import QuoteSection from '../components/QuoteSection'
import { SmsLink } from '../components/PhoneLink'
import { JOB_VIDEOS, YOUTUBE_CHANNEL, videoSchema } from '../data/videos'

export const metadata: Metadata = {
  title: 'Recent Junk Removal Jobs | Real Videos from Brampton & Toronto',
  description:
    'Watch real DuraJunk jobs: backyard cleanouts, pergola and trellis teardowns, and debris removal across Brampton, Toronto and the GTA. Call 905-782-6332.',
  alternates: { canonical: '/jobs' },
}

const BASE = 'https://durajunk.ca'

export default function JobsPage() {
  const phone = '905-782-6332'

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JOB_VIDEOS.map((v) => videoSchema(v, BASE))) }}
      />

      <section className="bg-black text-white px-4 sm:px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-4">Real Jobs</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5 tracking-tight">Watch Us Work</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            No stock photos. These are real DuraJunk jobs filmed by our crew in Brampton, Toronto and across the GTA.
          </p>
        </div>
      </section>

      <section className="px-4 sm:px-6 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-5">
          {JOB_VIDEOS.map((v, i) => (
            <article key={v.id} className="flex flex-col">
              <YouTubeShort id={v.id} title={v.title} priority={i < 2} />
              <div className="pt-4">
                <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-1.5">
                  <MapPin className="w-3 h-3" />
                  {v.city}
                  <span className="ml-auto text-yellow-600 font-medium bg-yellow-50 border border-yellow-100 px-2 py-0.5 rounded-full">
                    {v.service}
                  </span>
                </div>
                <h2 className="font-bold text-sm sm:text-base leading-snug mb-1">
                  <Link href={`/jobs/${v.slug}`} className="hover:text-yellow-600 transition-colors">
                    {v.title}
                  </Link>
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">{v.summary}</p>
                <Link href={`/jobs/${v.slug}`} className="inline-block mt-2 text-sm font-bold text-yellow-600 hover:text-yellow-700">
                  Job details →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="max-w-6xl mx-auto mt-16 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`tel:${phone.replace(/-/g, '')}`}
            className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition-colors w-full sm:w-auto"
          >
            <Phone className="w-5 h-5" />
            Call {phone}
          </a>
          <SmsLink className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold hover:bg-yellow-300 transition-colors w-full sm:w-auto">
            Text photos for a quote
          </SmsLink>
          <a
            href={YOUTUBE_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-gray-200 px-8 py-4 rounded-xl font-bold hover:border-yellow-400 hover:bg-yellow-50 transition-all w-full sm:w-auto"
          >
            <CirclePlay className="w-5 h-5" />
            More videos on YouTube
          </a>
        </div>
      </section>

      <QuoteSection heading="Get a Quote for a Job Like These" />
    </main>
  )
}
