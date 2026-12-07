'use client'

import { MessageSquare, Phone } from 'lucide-react'
import { ORANGE_BUTTON, PHONE_DISPLAY, SMS_HREF, TEL_HREF } from '../lib/site'

export default function FloatingCTA() {
  return (
    <div className="fixed bottom-3 inset-x-3 z-50 md:hidden grid grid-cols-2 gap-2">
      <a
        href={TEL_HREF}
        className="flex items-center justify-center gap-2 bg-yellow-400 text-black px-4 py-3.5 rounded-full font-bold shadow-lg shadow-black/30 hover:bg-yellow-300 active:scale-95 transition-all"
        aria-label={`Call ${PHONE_DISPLAY}`}
      >
        <Phone className="w-4 h-4" />
        <span className="text-sm">Call</span>
      </a>
      <a
        href={SMS_HREF}
        className={`flex items-center justify-center gap-2 px-4 py-3.5 rounded-full font-bold shadow-lg shadow-black/30 active:scale-95 transition-all ${ORANGE_BUTTON}`}
        aria-label={`Text ${PHONE_DISPLAY}`}
      >
        <MessageSquare className="w-4 h-4" />
        <span className="text-sm">Text</span>
      </a>
    </div>
  )
}
