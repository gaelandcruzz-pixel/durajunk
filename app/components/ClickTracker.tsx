'use client'

import { useEffect } from 'react'
import { track } from '../lib/analytics'

export default function ClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as Element | null)?.closest?.('a')
      if (!anchor) return
      const href = anchor.getAttribute('href') || ''
      const linkText = (anchor.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80)
      const pagePath = window.location.pathname

      if (href.startsWith('tel:')) {
        track('phone_click', { link_url: href, link_text: linkText, page_path: pagePath })
      } else if (href.startsWith('sms:') || href.startsWith('sms-')) {
        track('sms_click', { link_url: href.split('?')[0], link_text: linkText, page_path: pagePath })
      }
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
