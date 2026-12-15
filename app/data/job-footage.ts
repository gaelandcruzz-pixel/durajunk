import { SITE_URL } from '../lib/site'

/** Real job footage filmed December 14, 2026. Files live in public/videos/. */
export type JobFootage = {
  slug: string
  title: string
  description: string
  /** ISO 8601 duration for VideoObject. */
  duration: string
  uploadDate: '2026-12-14'
  src: string
  poster: string
  captions: string
}

const UPLOAD_DATE = '2026-12-14' as const

export const JOB_FOOTAGE: JobFootage[] = [
  {
    slug: 'full-job-start-to-finish',
    title: 'The Full Job, Start to Finish',
    description:
      'Follow a DuraJunk job from hitching up and dropping the trailer in the driveway to hauling it away and tipping it out with the hydraulic dump. Call or text 905-782-6332 for a quote.',
    duration: 'PT1M11S',
    uploadDate: UPLOAD_DATE,
    src: '/videos/full-job-start-to-finish.mp4',
    poster: '/videos/full-job-start-to-finish.jpg',
    captions: '/videos/full-job-start-to-finish.vtt',
  },
  {
    slug: 'full-to-empty',
    title: 'Full Trailer to Tipped Out',
    description:
      'A packed trailer arrives at the disposal site and the hydraulic dump tips the whole load out. Call or text 905-782-6332 for a quote.',
    duration: 'PT21S',
    uploadDate: UPLOAD_DATE,
    src: '/videos/full-to-empty.mp4',
    poster: '/videos/full-to-empty.jpg',
    captions: '/videos/full-to-empty.vtt',
  },
  {
    slug: 'dump-trailer-rental',
    title: 'Dump Trailer Rental',
    description:
      'See how a DuraJunk dump trailer rental works: our roomy 6-by-12 trailer with six-foot walls is dropped in your driveway, you fill it at your own pace, and we haul it away. Call or text 905-782-6332 for a quote.',
    duration: 'PT37S',
    uploadDate: UPLOAD_DATE,
    src: '/videos/dump-trailer-rental.mp4',
    poster: '/videos/dump-trailer-rental.jpg',
    captions: '/videos/dump-trailer-rental.vtt',
  },
  {
    slug: 'hydraulic-dump',
    title: 'Watch the Hydraulic Dump',
    description:
      'Watch the hydraulic dump lift the bed so the whole load slides right out. Call or text 905-782-6332 for a quote.',
    duration: 'PT22S',
    uploadDate: UPLOAD_DATE,
    src: '/videos/hydraulic-dump.mp4',
    poster: '/videos/hydraulic-dump.jpg',
    captions: '/videos/hydraulic-dump.vtt',
  },
  {
    slug: 'hitch-up',
    title: 'How We Hitch Up Before Every Haul',
    description:
      'Before every haul we line up the hitch, put the ring on the hook, attach the safety chains and lock the coupler. Call or text 905-782-6332 for a quote.',
    duration: 'PT24S',
    uploadDate: UPLOAD_DATE,
    src: '/videos/hitch-up.mp4',
    poster: '/videos/hitch-up.jpg',
    captions: '/videos/hitch-up.vtt',
  },
  {
    slug: 'wrapping-up-the-job',
    title: 'How We Wrap Up a Job',
    description:
      'See how we finish a job: hook up the packed trailer, haul it to the disposal site and tip it out with the hydraulic dump. Call or text 905-782-6332 for a quote.',
    duration: 'PT50S',
    uploadDate: UPLOAD_DATE,
    src: '/videos/wrapping-up-the-job.mp4',
    poster: '/videos/wrapping-up-the-job.jpg',
    captions: '/videos/wrapping-up-the-job.vtt',
  },
]

/** Strongest four. The last two overlap these shots the most. */
export const FEATURED_JOB_FOOTAGE = JOB_FOOTAGE.slice(0, 4)

export const DUMP_TRAILER_FOOTAGE = JOB_FOOTAGE.filter(
  (video) => video.slug === 'dump-trailer-rental' || video.slug === 'hydraulic-dump',
)

export function footageVideoSchema(video: JobFootage) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title,
    description: video.description,
    thumbnailUrl: `${SITE_URL}${video.poster}`,
    contentUrl: `${SITE_URL}${video.src}`,
    uploadDate: video.uploadDate,
    duration: video.duration,
  }
}
