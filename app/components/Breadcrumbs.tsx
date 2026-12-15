'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LABELS: Record<string, string> = {
  services: 'Services',
  'service-areas': 'Service areas',
  jobs: 'Our work',
  videos: 'Videos',
  blog: 'Blog',
  contact: 'Contact',
  about: 'About',
  privacy: 'Privacy',
  'furniture-removal': 'Furniture & appliance removal',
  'appliance-removal': 'Appliance removal',
  'mattress-removal': 'Mattress removal',
  'hot-tub-removal': 'Hot tub removal',
  'garage-basement-cleanout': 'Garage & basement cleanouts',
  'estate-hoarder-cleanouts': 'Estate & hoarder cleanouts',
  'construction-debris-removal': 'Construction debris',
  demolition: 'Demolition',
  'dump-trailer-rental': 'Dump trailer rental',
  toronto: 'Toronto',
  'north-york': 'North York',
  etobicoke: 'Etobicoke',
  scarborough: 'Scarborough',
  mississauga: 'Mississauga',
  brampton: 'Brampton',
  vaughan: 'Vaughan',
  oakville: 'Oakville',
  milton: 'Milton',
  markham: 'Markham',
  'richmond-hill': 'Richmond Hill',
  hamilton: 'Hamilton',
  burlington: 'Burlington',
  pickering: 'Pickering',
  ajax: 'Ajax',
  newmarket: 'Newmarket',
  aurora: 'Aurora',
  barrie: 'Barrie',
  whitby: 'Whitby',
  stouffville: 'Stouffville',
  bradford: 'Bradford',
  bolton: 'Bolton',
}

function labelFor(segment: string) {
  if (LABELS[segment]) return LABELS[segment]
  return segment
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export default function Breadcrumbs() {
  const pathname = usePathname()
  if (!pathname || pathname === '/') return null

  const parts = pathname.split('/').filter(Boolean)
  const crumbs = parts.map((part, index) => ({
    name: labelFor(part),
    href: `/${parts.slice(0, index + 1).join('/')}`,
  }))

  return (
    <nav className="wrap crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {crumbs.map((crumb, index) => {
        const last = index === crumbs.length - 1
        return (
          <span key={crumb.href} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true">/</span>
            {last ? <span>{crumb.name}</span> : <Link href={crumb.href}>{crumb.name}</Link>}
          </span>
        )
      })}
    </nav>
  )
}
