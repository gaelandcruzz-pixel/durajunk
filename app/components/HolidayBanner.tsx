'use client'

import { useEffect, useState } from 'react'
import { HOLIDAY_OFFER_COPY, HOLIDAY_OFFER_ENDS_AT, PHONE_TEL } from '../lib/site'

const DISMISS_KEY = 'durajunk-holiday-offer-dismissed'

/**
 * Renders nothing until mounted, then only if the offer is still open and
 * the visitor has not dismissed it. That keeps the server HTML stable and
 * leaves no gap when the banner is hidden.
 * Call and Text are plain tel:/sms: links so ClickTracker fires phone_click
 * and sms_click. No new analytics code.
 */
export default function HolidayBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (Date.now() >= Date.parse(HOLIDAY_OFFER_ENDS_AT)) return
    try {
      if (window.localStorage.getItem(DISMISS_KEY) === '1') return
    } catch {
      // Storage can be blocked. Still show the offer for this visit.
    }
    setVisible(true)
  }, [])

  if (!visible) return null

  function dismiss() {
    try {
      window.localStorage.setItem(DISMISS_KEY, '1')
    } catch {
      // Dismissal still hides it for this visit.
    }
    setVisible(false)
  }

  return (
    <div className="bg-yellow-400 text-black">
      <div className="max-w-7xl mx-auto px-3 py-2 flex flex-wrap items-center gap-2 sm:gap-3">
        <p className="text-xs sm:text-sm leading-snug font-medium flex-1 min-w-[14rem]">
          {HOLIDAY_OFFER_COPY}
        </p>
        <div className="flex items-center gap-2">
          <a
            href={`tel:${PHONE_TEL}`}
            className="inline-flex items-center justify-center bg-black text-white text-sm font-bold px-3 py-1.5 rounded-lg"
          >
            Call
          </a>
          <a
            href={`sms:${PHONE_TEL}`}
            className="inline-flex items-center justify-center bg-black text-white text-sm font-bold px-3 py-1.5 rounded-lg"
          >
            Text
          </a>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss holiday offer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg font-bold text-lg leading-none hover:bg-black/10"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  )
}
