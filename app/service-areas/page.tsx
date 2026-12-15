import type { Metadata } from 'next'
import Link from 'next/link'
import QuoteSection from '../components/QuoteSection'
import { CallTextButtons } from '../components/seo'
import { SERVICE_AREA } from '../lib/site'

export const metadata: Metadata = {
  title: { absolute: 'Junk Removal across Toronto & the GTA | DuraJunk' },
  description:
    'Same-day junk removal from Hamilton to Ajax and north to Barrie. Call or text 905-782-6332 for a quote.',
  alternates: { canonical: '/service-areas' },
}

const GROUPS: { region: string; cities: [string, string][] }[] = [
  {
    region: 'Toronto',
    cities: [
      ['Toronto', '/service-areas/toronto'],
      ['Etobicoke', '/service-areas/etobicoke'],
      ['North York', '/service-areas/north-york'],
      ['Scarborough', '/service-areas/scarborough'],
    ],
  },
  {
    region: 'Peel',
    cities: [
      ['Mississauga', '/service-areas/mississauga'],
      ['Brampton', '/service-areas/brampton'],
      ['Bolton (Caledon)', '/service-areas/bolton'],
    ],
  },
  {
    region: 'York',
    cities: [
      ['Vaughan', '/service-areas/vaughan'],
      ['Richmond Hill', '/service-areas/richmond-hill'],
      ['Markham', '/service-areas/markham'],
      ['Aurora', '/service-areas/aurora'],
      ['Newmarket', '/service-areas/newmarket'],
      ['Stouffville', '/service-areas/stouffville'],
    ],
  },
  {
    region: 'Durham',
    cities: [
      ['Pickering', '/service-areas/pickering'],
      ['Ajax', '/service-areas/ajax'],
      ['Whitby', '/service-areas/whitby'],
    ],
  },
  {
    region: 'Halton',
    cities: [
      ['Oakville', '/service-areas/oakville'],
      ['Burlington', '/service-areas/burlington'],
      ['Milton', '/service-areas/milton'],
    ],
  },
  {
    region: 'Hamilton',
    cities: [['Hamilton', '/service-areas/hamilton']],
  },
  {
    region: 'Simcoe',
    cities: [
      ['Barrie', '/service-areas/barrie'],
      ['Bradford', '/service-areas/bradford'],
    ],
  },
]

export default function ServiceAreasPage() {
  return (
    <main className="min-h-screen px-6 py-16 text-[#17120F]">
      <div className="max-w-5xl mx-auto">
        <p className="eyebrow">Service areas</p>
        <h1 className="page-h1">
          Junk Removal across Toronto &amp; the GTA
        </h1>
        <p className="text-lg text-[#5E5650] mb-4 max-w-3xl">
          Same-day junk removal in Toronto, Mississauga, Brampton, Vaughan, Oakville, Milton, Etobicoke, North York and the rest of the GTA. {SERVICE_AREA}
        </p>
        <div className="mb-10">
          <CallTextButtons />
        </div>

        <div className="space-y-10 mb-12">
          {GROUPS.map((group) => (
            <section key={group.region}>
              <h2 className="text-2xl font-bold mb-3">{group.region}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {group.cities.map(([city, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="border border-gray-200 rounded-xl px-4 py-3 font-bold text-sm hover:border-yellow-400"
                  >
                    {city}
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>

      </div>
      <QuoteSection
        heading="Call or text for a quote"
        subheading="Text a photo of your junk for an upfront quote. Tell us your name, phone, city and what needs removing."
      />
    </main>
  )
}
