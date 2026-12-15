import type { Metadata } from 'next'
import { SmsLink } from '../components/PhoneLink'

export const metadata: Metadata = {
  title: 'About Us | Local Brampton Junk Removal Team',
  description:
    'DuraJunk is a local Brampton crew serving the GTA. Call or text for a quote and same-day availability. Call 905-782-6332.',
}

export default function AboutPage() {
  const phone = '905-782-6332'

  return (
    <main className="min-h-screen px-6 py-16 text-[#17120F]">
      <div className="max-w-4xl mx-auto">
        <p className="text-yellow-600 font-bold mb-4">ABOUT US</p>

        {/* Owner TODO: "Brampton's Trusted Junk Removal Team" was removed until it can be verified. */}
        <h1 className="page-h1">
          A Local Junk Removal Crew in Brampton
        </h1>

        <p className="text-lg text-gray-600 mb-8 max-w-2xl">
          DuraJunk is a local crew serving Brampton and the GTA.
          We make junk removal simple — send photos, get a clear price, and
          we handle the lifting, loading, and disposal the same day.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-gray-100 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">What We Do</h2>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Furniture and appliance removal</li>
              <li>✓ Garage and basement cleanouts</li>
              <li>✓ Storage unit and estate cleanouts</li>
              <li>✓ Carpet and renovation debris removal</li>
              <li>✓ Office and commercial junk removal</li>
            </ul>
          </div>

          <div className="bg-gray-100 rounded-2xl p-8">
            <h2 className="text-2xl font-bold mb-4">Why Choose Us</h2>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Same-day and next-day availability</li>
              <li>✓ Call or text for a quote — no surprises</li>
              <li>✓ We handle the heavy lifting</li>
              <li>✓ Responsible disposal and recycling</li>
              <li>✓ Serving Brampton, Mississauga, and the GTA</li>
            </ul>
          </div>
        </div>

        <p className="text-gray-600 mb-12">
          Want to see how we work? Watch real jobs on our{' '}
          <a href="/jobs" className="font-bold text-yellow-600 hover:text-yellow-700">jobs page</a>{' '}
          or on{' '}
          <a href="https://www.youtube.com/@gaelandcruz" target="_blank" rel="noopener noreferrer" className="font-bold text-yellow-600 hover:text-yellow-700">YouTube</a>.
        </p>

        <div className="final">
          <h2 className="text-2xl font-bold mb-3">Ready to Clear It Out?</h2>
          <p className="text-gray-300 mb-6">Call or text us for a fast, a quote.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`tel:${phone.replace(/-/g, '')}`}
              className="bg-yellow-400 text-black px-8 py-4 rounded-lg font-bold inline-block"
            >
              Call {phone}
            </a>
            <SmsLink className="bg-[#F64028] text-black px-8 py-4 rounded-lg font-bold inline-flex items-center justify-center hover:bg-[#B81500]">
              Text photos for a quote
            </SmsLink>
          </div>
        </div>
      </div>
    </main>
  )
}
