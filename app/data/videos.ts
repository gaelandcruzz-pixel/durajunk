// Job videos from the YouTube channel (https://www.youtube.com/@gaelandcruz).
// To add a new video: drop a vertical cover image in public/images/videos/<id>.jpg
// and add an entry below. It shows up on the homepage, /jobs and in the sitemap.

export const YOUTUBE_CHANNEL = 'https://www.youtube.com/@gaelandcruz'

export type JobVideo = {
  id: string            // YouTube video ID
  slug: string          // URL: /jobs/<slug>
  title: string         // Page + card title
  city: string
  service: string       // Short service tag
  summary: string       // One sentence for cards and meta description
  body: string[]        // Paragraphs for the job page
  removed: string[]     // What went in the truck
  uploadDate: string    // ISO date the video was posted
  durationSeconds: number
}

export const JOB_VIDEOS: JobVideo[] = [
  {
    id: 'e3F6jXK6HbE',
    slug: 'backyard-cleanout-toronto',
    title: 'Backyard Junk Cleanout in Toronto',
    city: 'Toronto',
    service: 'Yard Cleanout',
    summary:
      'A backyard piled high with bins, tarps, tools and household junk — sorted, loaded and hauled away by our crew.',
    body: [
      'This Toronto backyard had a large pile of mixed junk built up against the fence: plastic storage bins, tarps, old tools, wire, scrap wood and general household items.',
      'Our crew worked through the pile item by item, separating anything worth keeping for the homeowner from what needed to go, then loaded everything else into the truck.',
      'Yard cleanouts like this are some of the most common jobs we do. If you have a pile like this behind your house, text us a photo and we will give you a price before we come out.',
    ],
    removed: ['Plastic storage bins', 'Tarps', 'Old tools and scrap metal', 'Scrap wood', 'Mixed household junk'],
    uploadDate: '2026-08-24',
    durationSeconds: 39,
  },
  {
    id: 'mCM6wFNUy8U',
    slug: 'trellis-removal-brampton',
    title: 'Garden Trellis Teardown & Removal in Brampton',
    city: 'Brampton',
    service: 'Structure Removal',
    summary:
      'An old wooden garden trellis along the side of a Brampton home taken down and hauled away.',
    body: [
      'This Brampton homeowner wanted an old painted wooden trellis along the side of the house gone for good.',
      'We took the structure apart board by board, pulled it away from the brick, and loaded all of the lumber for disposal so nothing was left leaning against the house.',
      'We do more than pick up junk that is already loose. If you have an old trellis, fence section, shed or deck that needs to come down, we can take it apart and haul it away in one visit.',
    ],
    removed: ['Wooden trellis panels', 'Posts and framing', 'Painted lumber'],
    uploadDate: '2026-08-24',
    durationSeconds: 38,
  },
  {
    id: 'iQXivcS3jmQ',
    slug: 'sunroom-cleanout-brampton',
    title: 'Sunroom Junk Cleanout in Brampton',
    city: 'Brampton',
    service: 'Cleanout',
    summary:
      'An enclosed sunroom piled with bagged junk, old clothes and debris — bagged, carried out and swept clean.',
    body: [
      'This Brampton sunroom had turned into a storage room: bags of junk, piles of old clothing and loose debris covering the floor.',
      'Our crew bagged everything up, carried it out through the house, and swept the floor so the homeowner was left with an empty room.',
      'Sunrooms, porches and back rooms tend to collect junk over the years. Text us photos of yours and we will give you an upfront price.',
    ],
    removed: ['Bagged household junk', 'Old clothing', 'Loose debris'],
    uploadDate: '2026-08-24',
    durationSeconds: 21,
  },
  {
    id: 'Ij5rxmT972A',
    slug: 'pergola-removal-brampton',
    title: 'Wooden Pergola Removal in Brampton',
    city: 'Brampton',
    service: 'Structure Removal',
    summary:
      'An old wooden pergola on an interlock patio in Brampton taken apart and hauled away.',
    body: [
      'An old painted wooden pergola was sitting over a garden bed on this Brampton property, and the homeowner wanted it gone.',
      'We dismantled the structure on site, stacked the boards on the interlock, and hauled every piece away.',
      'Pergolas, gazebos, sheds and old decks take time and tools to take down safely. We handle the teardown and the disposal, so you only have to make one call.',
    ],
    removed: ['Pergola posts and beams', 'Painted lumber', 'Hardware'],
    uploadDate: '2026-08-24',
    durationSeconds: 25,
  },
]

export function getJobVideo(slug: string) {
  return JOB_VIDEOS.find((v) => v.slug === slug)
}

export function videoSchema(v: JobVideo, base: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: v.title,
    description: v.summary,
    thumbnailUrl: `${base}/images/videos/${v.id}.jpg`,
    uploadDate: v.uploadDate,
    duration: `PT${v.durationSeconds}S`,
    contentUrl: `https://www.youtube.com/shorts/${v.id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
  }
}
