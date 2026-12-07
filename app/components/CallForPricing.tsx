import { Phone } from 'lucide-react'
import { SMS_HREF } from '../lib/site'

/** Prominent call and text actions. No price other than the minimum load line. */
export default function CallForPricing({
  dark = false,
}: {
  dark?: boolean
}) {
  const box = dark
    ? 'bg-black text-white'
    : 'bg-gray-50 text-gray-900 border border-gray-200'
  const text = dark ? 'text-gray-300' : 'text-gray-600'

  return (
    <div className={`not-prose my-8 rounded-2xl p-6 sm:p-8 text-center ${box}`}>
      <h2 className="text-2xl sm:text-3xl font-bold mb-2">Call or text for pricing</h2>
      <p className={`${text} mb-6`}>
        Minimum load from $100. The final price is confirmed on-site.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href="tel:9057826332"
          className="inline-flex items-center justify-center gap-2 bg-yellow-400 text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-yellow-300"
        >
          <Phone className="w-5 h-5" />
          Call (905) 782-6332
        </a>
        <a
          href={SMS_HREF}
          className="inline-flex items-center justify-center gap-2 bg-[#f76a00] text-black px-8 py-4 rounded-xl font-bold text-lg hover:bg-[#ff8c3a]"
        >
          Text photos for a fast quote
        </a>
      </div>
    </div>
  )
}
