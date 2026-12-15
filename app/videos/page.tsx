import type { Metadata } from 'next'
import JobFootageCards from '../components/JobFootageCards'
import QuoteSection from '../components/QuoteSection'
import { JsonLd, breadcrumbSchema } from '../components/seo'
import { JOB_FOOTAGE } from '../data/job-footage'
import { SITE_URL } from '../lib/site'

export const metadata: Metadata = {
  title: 'See Us in Action',
  description:
    'Watch real DuraJunk jobs: hitch-up, dump trailer rental, and the hydraulic dump across Toronto and the GTA. Call or text 905-782-6332 for a quote.',
  alternates: { canonical: '/videos' },
}

export default function VideosPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Videos', url: `${SITE_URL}/videos` },
        ])}
      />
      <section className="bg-black px-4 py-20 text-white sm:px-6">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-yellow-400">Real jobs</p>
          <h1 className="mb-5 text-4xl font-bold tracking-tight md:text-6xl">See us in action</h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Real DuraJunk work filmed December 14, 2026. Hitch-up, a full trailer, dump trailer rental, and the hydraulic dump. Call or text for a quote.
          </p>
        </div>
      </section>
      <section className="px-4 py-16 sm:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <JobFootageCards videos={JOB_FOOTAGE} headingLevel="h2" />
        </div>
      </section>
      <QuoteSection
        heading="Call or text for a quote"
        subheading="Send photos of the load and we will reply with a free quote."
      />
    </main>
  )
}
