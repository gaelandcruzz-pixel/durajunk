import { MessageSquare, Phone } from 'lucide-react'
import { footageVideoSchema, type JobFootage } from '../data/job-footage'
import { PHONE_DISPLAY } from '../lib/site'
import JobFootagePlayer from './JobFootagePlayer'
import { PhoneLink, SmsLink } from './PhoneLink'

function VideoJsonLd({ data }: { data: ReturnType<typeof footageVideoSchema> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}

export default function JobFootageCards({
  videos,
  tone = 'light',
  headingLevel = 'h3',
}: {
  videos: JobFootage[]
  tone?: 'light' | 'dark'
  headingLevel?: 'h2' | 'h3'
}) {
  const Heading = headingLevel
  const titleClass = tone === 'dark' ? 'text-white' : 'text-gray-900'
  const bodyClass = tone === 'dark' ? 'text-gray-400' : 'text-gray-600'
  const textButtonClass =
    tone === 'dark'
      ? 'border border-yellow-400 text-white hover:bg-white/10'
      : 'border border-yellow-400 text-gray-900 hover:bg-yellow-50'

  return (
    <>
      <noscript>
        <style>{`.footage-hold{display:none !important}`}</style>
      </noscript>
      {videos.map((video) => (
        <VideoJsonLd key={video.slug} data={footageVideoSchema(video)} />
      ))}
      <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-4 sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 lg:grid-cols-4">
        {videos.map((video) => (
          <article
            key={video.slug}
            className="flex w-[70vw] max-w-[280px] shrink-0 snap-start flex-col md:w-auto md:max-w-none"
          >
            <JobFootagePlayer
              src={video.src}
              poster={video.poster}
              captions={video.captions}
              title={video.title}
            />
            <Heading className={`mt-3 text-base font-bold leading-snug ${titleClass}`}>
              {video.title}
            </Heading>
            <p className={`mt-1 flex-1 text-sm leading-relaxed ${bodyClass}`}>{video.description}</p>
            <p className={`mt-3 text-sm font-semibold ${titleClass}`}>Call or text for a quote</p>
            <div className="mt-2 flex flex-col gap-2">
              <PhoneLink className="inline-flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-3 py-2.5 text-sm font-bold text-black hover:bg-yellow-300">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call {PHONE_DISPLAY}
              </PhoneLink>
              <SmsLink className={`inline-flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold ${textButtonClass}`}>
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                Text {PHONE_DISPLAY}
              </SmsLink>
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
