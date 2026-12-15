import type { Metadata } from 'next'
import { Phone, ArrowLeft } from 'lucide-react'
import { PHONE_PARENS, TEL_HREF } from './lib/site'

export const metadata: Metadata = {
  title: 'Page Not Found',
}

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-6 py-20">
      <div className="text-center max-w-lg">
        <p className="eyebrow">404</p>
        <h1 className="page-h1">Page not found</h1>
        <p className="text-[#5E5650] mb-8">
          That page isn&apos;t here. Try a service, a city, or call or text for a quote.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a href="/" className="btn btn-white">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to home
          </a>
          <a href={TEL_HREF} className="btn btn-red">
            <Phone className="w-4 h-4" aria-hidden="true" /> Call {PHONE_PARENS}
          </a>
        </div>
      </div>
    </main>
  )
}
