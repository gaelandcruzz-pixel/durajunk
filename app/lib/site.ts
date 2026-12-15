export const SITE_URL = 'https://durajunk.ca'

export const PHONE_DISPLAY = '905-782-6332'
export const PHONE_TEL = '9057826332'
/** E.164 form for JSON-LD telephone. Swap this with PHONE_DISPLAY when the number changes. */
export const PHONE_E164 = '+19057826332'
export const TEL_HREF = `tel:${PHONE_TEL}`

export const CONTACT_EMAIL = 'info@durajunk.ca'
export const MAILTO_HREF = `mailto:${CONTACT_EMAIL}`

/** Customer-facing hours. Schema uses 08:00–22:00. */
export const HOURS_LABEL = 'Mon – Sun · 8am – 10pm'

// `?&body` is the cross-platform form: iOS reads `&body`, Android reads `?body`.
const SMS_BODY = "Hi DuraJunk, I'd like a junk removal quote. Photos:"
export const SMS_HREF = `sms:${PHONE_TEL}?&body=${encodeURIComponent(SMS_BODY)}`

export const PRICING_GUIDE_HREF = '/pricing'

/** Service area. No distance charge is published. */
export const SERVICE_AREA =
  'We serve up to 100 km from Toronto, with same-day service available anywhere in that area.'

export const EMERGENCY_FEE =
  'Emergency appointments have an extra fee, disclosed after an in-person inspection.'

export const PAYMENT_METHODS = 'Cash, credit, debit and e-transfer'

/** Holiday offer. Ends Dec 31, 2026 23:59:59 America/Toronto. Not part of schema. */
export const HOLIDAY_OFFER_COPY =
  '$20 off holiday jobs booked by phone or text through Dec 31, 2026. One per customer, taken off the final quoted price.'
export const HOLIDAY_OFFER_ENDS_AT = '2027-01-01T05:00:00Z'

/** Write-a-review link. The profile has 0 reviews, so do not show a rating, stars, or a review count. */
export const GOOGLE_REVIEWS_URL = 'https://g.page/r/CXPZMdz-Js5HEBM/review'

/**
 * Claims removed until the owner can verify them:
 * - "500+ Jobs Completed" (homepage stats)
 * - "5★ Average Rating" (homepage stats)
 * - "Brampton's Top-Rated Junk Removal" (homepage badge and Brampton meta description)
 * - "Brampton's Trusted Junk Removal Team" (/about H1)
 */

/** Logo file is 600×209. Display size is set with CSS (h-12 is 48px tall). */
export const LOGO_WIDTH = 600
export const LOGO_HEIGHT = 209

/**
 * Black text on #F64028 is about 5.7:1. White text on #F64028 is about 3.7:1
 * and fails WCAG AA, so brand-red buttons use black text.
 * yellow-400 / yellow-300 are the brand red scale in app/globals.css.
 */
export const RED_BUTTON = 'bg-yellow-400 text-black hover:bg-yellow-300'
