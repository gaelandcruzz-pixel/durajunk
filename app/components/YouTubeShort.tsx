'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'

// Vertical YouTube Short. Shows the cover image until tapped, then loads the
// player — keeps YouTube's scripts off the page until someone wants to watch.
export default function YouTubeShort({
  id,
  title,
  priority = false,
  sizes = '(max-width: 640px) 50vw, 25vw',
}: {
  id: string
  title: string
  priority?: boolean
  sizes?: string
}) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-black">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image
            src={`/images/videos/${id}.jpg`}
            alt={title}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-yellow-400 shadow-lg transition-transform group-hover:scale-110">
            <Play className="ml-1 h-7 w-7 fill-black text-black" />
          </span>
        </button>
      )}
    </div>
  )
}
