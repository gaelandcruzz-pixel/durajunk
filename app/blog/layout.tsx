import { Phone } from 'lucide-react'
import QuoteSection from '../components/QuoteSection'
import { SmsLink } from '../components/PhoneLink'
import { ORANGE_BUTTON, PHONE_DISPLAY, TEL_HREF } from '../lib/site'

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <QuoteSection heading="Get a Junk Removal Quote" />
      <div className="sticky bottom-0 z-40 hidden md:block bg-black border-t border-white/10 px-4 py-3">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-4">
          <p className="text-white text-sm font-medium">
            Same-day junk removal across Brampton & the GTA
          </p>
          <div className="flex items-center gap-3">
            <a
              href={TEL_HREF}
              className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-colors ${ORANGE_BUTTON}`}
            >
              <Phone className="w-4 h-4" /> Call {PHONE_DISPLAY}
            </a>
            <SmsLink className="inline-flex items-center justify-center border border-white/25 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-white/10 transition-colors">
              Text photos for a quote
            </SmsLink>
          </div>
        </div>
      </div>
    </>
  )
}
