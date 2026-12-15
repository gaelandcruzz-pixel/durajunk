export const SITE_URL = 'https://durajunk.ca'

export const PHONE_DISPLAY = '905-782-6332'
/** Parentheses form used on calls to action. Same number, plain text. */
export const PHONE_PARENS = '(905) 782-6332'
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

/** Old pricing URL redirects here. No prices are published. */
export const PRICING_GUIDE_HREF = '/contact'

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

/** Primary button. Matches the Bright & Local red, #F64028. */
export const ORANGE_BUTTON = 'bg-[#F64028] text-white hover:bg-[#B81500]'

export const INSTAGRAM_URL = 'https://instagram.com/durajunk.ca'
export const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61597131009094'

export const AREAS: { name: string; href: string; highlight?: boolean }[] = [
  { name: 'Toronto', href: '/service-areas/toronto', highlight: true },
  { name: 'Brampton', href: '/service-areas/brampton', highlight: true },
  { name: 'Mississauga', href: '/service-areas/mississauga', highlight: true },
  { name: 'Vaughan', href: '/service-areas/vaughan', highlight: true },
  { name: 'Markham', href: '/service-areas/markham', highlight: true },
  { name: 'Oakville', href: '/service-areas/oakville', highlight: true },
  { name: 'Scarborough', href: '/service-areas/scarborough' },
  { name: 'North York', href: '/service-areas/north-york' },
  { name: 'Etobicoke', href: '/service-areas/etobicoke' },
  { name: 'Richmond Hill', href: '/service-areas/richmond-hill' },
  { name: 'Aurora', href: '/service-areas/aurora' },
  { name: 'Newmarket', href: '/service-areas/newmarket' },
  { name: 'Stouffville', href: '/service-areas/stouffville' },
  { name: 'Pickering', href: '/service-areas/pickering' },
  { name: 'Ajax', href: '/service-areas/ajax' },
  { name: 'Whitby', href: '/service-areas/whitby' },
  { name: 'Burlington', href: '/service-areas/burlington' },
  { name: 'Milton', href: '/service-areas/milton' },
  { name: 'Hamilton', href: '/service-areas/hamilton' },
  { name: 'Barrie', href: '/service-areas/barrie' },
  { name: 'Bradford', href: '/service-areas/bradford' },
  { name: 'Bolton', href: '/service-areas/bolton' },
]

export const SERVICES: { name: string; href: string }[] = [
  { name: 'All services', href: '/services' },
  { name: 'Furniture removal', href: '/services/furniture-removal' },
  { name: 'Appliance removal', href: '/services/appliance-removal' },
  { name: 'Mattress removal', href: '/services/mattress-removal' },
  { name: 'Garage & basement cleanouts', href: '/services/garage-basement-cleanout' },
  { name: 'Estate & hoarder cleanouts', href: '/services/estate-hoarder-cleanouts' },
  { name: 'Hot tub removal', href: '/services/hot-tub-removal' },
  { name: 'Construction debris', href: '/services/construction-debris-removal' },
  { name: 'Demolition', href: '/services/demolition' },
  { name: 'Dump trailer rental', href: '/services/dump-trailer-rental' },
]
