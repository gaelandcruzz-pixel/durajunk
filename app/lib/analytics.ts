export type AnalyticsParams = Record<string, string | number | boolean>

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

/**
 * GA4 events used on the site:
 * - phone_click: a tel: link
 * - sms_click: an sms: link
 * - generate_lead: the quote form returned success
 *
 * Google Ads and Meta are not loaded. When the owner has IDs, set:
 * - NEXT_PUBLIC_GOOGLE_ADS_ID (AW-…)
 * - NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL (conversion label for generate_lead)
 * - NEXT_PUBLIC_META_PIXEL_ID
 * The layout loads those tags only when the env vars are set. generate_lead
 * then also fires an Ads conversion and a Meta Lead event.
 */
export function track(eventName: string, params?: AnalyticsParams) {
  if (typeof window === 'undefined') return

  window.gtag?.('event', eventName, params)

  if (eventName !== 'generate_lead') return

  const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
  const adsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL
  if (adsId && adsLabel) {
    window.gtag?.('event', 'conversion', { send_to: `${adsId}/${adsLabel}` })
  }

  if (process.env.NEXT_PUBLIC_META_PIXEL_ID) {
    window.fbq?.('track', 'Lead')
  }
}
