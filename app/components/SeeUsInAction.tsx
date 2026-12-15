import Link from 'next/link'
import { FEATURED_JOB_FOOTAGE } from '../data/job-footage'
import JobFootageCards from './JobFootageCards'

export default function SeeUsInAction() {
  return (
    <section id="see-us-in-action" className="bg-zinc-950 px-4 py-16 text-white sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-yellow-400">On the job</p>
        <h2 className="text-3xl font-bold md:text-4xl">See us in action</h2>
        <p className="mt-3 max-w-2xl text-gray-400">
          Real DuraJunk jobs filmed December 14, 2026, from hitching up to tipping the load. Call or text for a quote.
        </p>
        <p className="mt-4 text-sm text-gray-400 md:hidden">Swipe to see more.</p>
        <div className="mt-8">
          <JobFootageCards videos={FEATURED_JOB_FOOTAGE} tone="dark" />
        </div>
        <div className="mt-10">
          <Link
            href="/videos"
            className="inline-flex items-center justify-center rounded-xl border border-white/20 px-8 py-3.5 text-sm font-bold text-white hover:bg-white/10"
          >
            Watch all six videos
          </Link>
        </div>
      </div>
    </section>
  )
}
