import type { MetadataRoute } from 'next'
import { JOB_VIDEOS } from './data/videos'

const BASE = 'https://durajunk.ca'

const UPDATED = '2026-12-14'

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: MetadataRoute.Sitemap = [
    { url: BASE,                                      priority: 1,   changeFrequency: 'weekly'  },
    { url: `${BASE}/services`,                        priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/pricing`,                         priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/services/furniture-removal`,      priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/services/appliance-removal`,      priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/services/mattress-removal`,       priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/services/hot-tub-removal`,        priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/services/construction-debris-removal`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/services/garage-basement-cleanout`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/services/estate-hoarder-cleanouts`, priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/services/demolition`,             priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/services/dump-trailer-rental`,    priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/contact`,                         priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/privacy`,                         priority: 0.3, changeFrequency: 'yearly' },
    { url: `${BASE}/about`,                           priority: 0.5, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas`,                   priority: 0.7, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/brampton`,          priority: 0.9, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/mississauga`,       priority: 0.9, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/toronto`,           priority: 0.9, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/vaughan`,           priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/oakville`,          priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/milton`,            priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/etobicoke`,         priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/north-york`,        priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/scarborough`,       priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/markham`,           priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/richmond-hill`,     priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/hamilton`,          priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/burlington`,        priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/pickering`,         priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/ajax`,              priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/newmarket`,         priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/aurora`,            priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/barrie`,            priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/whitby`,            priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/stouffville`,       priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/bradford`,          priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/service-areas/bolton`,            priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/videos`,                          priority: 0.8, changeFrequency: 'weekly'  },
    { url: `${BASE}/jobs`,                            priority: 0.8, changeFrequency: 'weekly'  },
    ...JOB_VIDEOS.map((v) => ({ url: `${BASE}/jobs/${v.slug}`, priority: 0.7, changeFrequency: 'monthly' as const })),
    { url: `${BASE}/blog`,                                                          priority: 0.7, changeFrequency: 'weekly'  },
    { url: `${BASE}/blog/how-much-does-junk-removal-cost-brampton`,                priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/5-signs-time-to-hire-junk-removal`,                       priority: 0.7, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/estate-cleanout-guide-brampton`,                          priority: 0.8, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/what-happens-to-your-junk`,                               priority: 0.7, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/garage-cleanout-tips-brampton`,                           priority: 0.7, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/carpet-removal-vs-junk-removal`,                          priority: 0.7, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/mattress-disposal-brampton`,                               priority: 0.7, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/appliance-removal-brampton`,                               priority: 0.7, changeFrequency: 'monthly' },
    { url: `${BASE}/blog/renovation-debris-removal-gta`,                            priority: 0.7, changeFrequency: 'monthly' },
  ]
  return routes.map((route) => ({ ...route, lastModified: UPDATED }))
}
