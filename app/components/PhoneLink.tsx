import Link from 'next/link'
import { PHONE_DISPLAY, PRICING_GUIDE_HREF, SMS_HREF, TEL_HREF } from '../lib/site'

export function PhoneLink({
  children,
  className,
}: {
  children?: React.ReactNode
  className?: string
}) {
  return (
    <a href={TEL_HREF} className={className}>
      {children ?? PHONE_DISPLAY}
    </a>
  )
}

export function SmsLink({
  children,
  className,
}: {
  children?: React.ReactNode
  className?: string
}) {
  return (
    <a href={SMS_HREF} className={className}>
      {children ?? 'Text photos for a quote'}
    </a>
  )
}

export function PriceAnchor({ className }: { className?: string }) {
  return (
    <p className={className}>
      Minimum load from{' '}
      <Link href={PRICING_GUIDE_HREF} className="font-bold underline underline-offset-2">
        $100
      </Link>
    </p>
  )
}
