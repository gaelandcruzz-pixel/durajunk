import Link from 'next/link'
import { FEATURED_JOB_FOOTAGE } from '../data/job-footage'
import JobFootageCards from './JobFootageCards'

export default function SeeUsInAction() {
  return (
    <section id="see-us-in-action" className="home-section" style={{ paddingTop: 20 }}>
      <div className="wrap">
        <span className="eyebrow">On the job</span>
        <h2>See us in action</h2>
        <p className="sub">
          Real DuraJunk jobs filmed December 14, 2026, from hitching up to tipping the load. Call or text for a quote.
        </p>
        <p className="mt-4 text-sm text-[#5E5650] md:hidden">Swipe to see more.</p>
        <div className="mt-8">
          <JobFootageCards videos={FEATURED_JOB_FOOTAGE} />
        </div>
        <div className="mt-8">
          <Link href="/videos" className="btn btn-white">
            Watch all six videos
          </Link>
        </div>
      </div>
    </section>
  )
}
