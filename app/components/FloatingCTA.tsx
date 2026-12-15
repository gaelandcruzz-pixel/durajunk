import { MessageSquare, Phone } from 'lucide-react'
import { PHONE_PARENS, SMS_HREF, TEL_HREF } from '../lib/site'

export default function FloatingCTA() {
  return (
    <div className="dock">
      <a className="btn btn-red" href={TEL_HREF} aria-label={`Call ${PHONE_PARENS}`}>
        <Phone className="w-4 h-4" aria-hidden="true" />
        Call
      </a>
      <a className="btn btn-white" href={SMS_HREF} aria-label={`Text ${PHONE_PARENS}`}>
        <MessageSquare className="w-4 h-4" aria-hidden="true" />
        Text
      </a>
    </div>
  )
}
