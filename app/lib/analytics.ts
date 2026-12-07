export type AnalyticsParams = Record<string, string | number | boolean>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

function publicTrackingId(value: string | undefined) {
  if (!value || !/^[A-Za-z0-9_-]{4,40}$/.test(value)) return ''
  return value
}

/** Empty unless NEXT_PUBLIC_META_PIXEL_ID is a safe public id. */
export function metaPixelId() {
  return publicTrackingId(process.env.NEXT_PUBLIC_META_PIXEL_ID)
}

/**
 * GA4 events used on the site:
 * - phone_click: a tel: link
 * - sms_click: an sms: link
 * - generate_lead: the quote form returned success
 *
 * Google Ads and Meta stay off until IDs exist:
 * - NEXT_PUBLIC_GOOGLE_ADS_ID (AW-…)
 * - NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL (conversion label for generate_lead)
 * - NEXT_PUBLIC_META_PIXEL_ID (MetaPixel loads PageView; generate_lead fires Lead)
 */
export function track(eventName: string, params?: AnalyticsParams) {
  if (typeof window === 'undefined') return

  window.gtag?.('event', eventName, params)

  if (eventName !== 'generate_lead') return

  const adsId = publicTrackingId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID)
  const adsLabel = publicTrackingId(process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL)
  if (adsId && adsLabel) {
    window.gtag?.('event', 'conversion', { send_to: `${adsId}/${adsLabel}` })
  }

  if (metaPixelId()) {
    window.fbq?.('track', 'Lead')
  }
}
