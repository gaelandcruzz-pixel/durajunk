'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, MessageSquare, Phone, X } from 'lucide-react'
import { PHONE_PARENS, SMS_HREF, TEL_HREF } from '../lib/site'

const LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'Our work', href: '/jobs' },
  { label: 'Service areas', href: '/service-areas' },
  { label: 'FAQ', href: '/#faq' },
]

const MORE = [
  { label: 'Videos', href: '/videos' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="wrap in">
        <Link href="/" aria-label="DuraJunk home">
          <img
            src="/logos/durajunk-red-transparent.png"
            alt="DuraJunk"
            width={600}
            height={209}
            className="h-11 w-auto"
          />
        </Link>
        <nav className="desk" aria-label="Primary">
          {LINKS.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="acts">
          <a className="btn btn-white" href={SMS_HREF}>
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            Text us
          </a>
          <a className="btn btn-red" href={TEL_HREF}>
            <Phone className="w-4 h-4" aria-hidden="true" />
            {PHONE_PARENS}
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile">
          {[...LINKS, ...MORE].map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
