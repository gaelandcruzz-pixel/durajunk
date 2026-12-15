'use client'

import { Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

/**
 * Vertical job clip. The MP4 uses preload="none", so it is not fetched until
 * play. The poster image stays on a lazy <img> until the card nears the
 * viewport, which keeps below-the-fold posters off the first load.
 */
export default function JobFootagePlayer({
  src,
  poster,
  captions,
  title,
}: {
  src: string
  poster: string
  captions: string
  title: string
}) {
  const frameRef = useRef<HTMLDivElement>(null)
  // Start closed on the server and the client. IntersectionObserver does not
  // exist during SSR, so it must not decide the first render.
  const [near, setNear] = useState(false)

  useEffect(() => {
    const node = frameRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true)
          observer.disconnect()
        }
      },
      { rootMargin: '300px 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  function playFromPoster(event: React.MouseEvent<HTMLButtonElement>) {
    const video = event.currentTarget.previousElementSibling
    if (video instanceof HTMLVideoElement) {
      video.poster = poster
      void video.play()
    }
    setNear(true)
  }

  return (
    <div ref={frameRef} className="relative aspect-[9/16] w-full overflow-hidden rounded-2xl bg-black">
      <video
        className="absolute inset-0 h-full w-full bg-black object-contain"
        width={720}
        height={1280}
        poster={near ? poster : undefined}
        preload="none"
        playsInline
        controls
        aria-label={title}
        onPlay={(event) => {
          document.querySelectorAll('video').forEach((node) => {
            if (node !== event.currentTarget) node.pause()
          })
        }}
      >
        <source src={src} type="video/mp4" />
        {/* The clips already have burned-in subtitles, so the track stays off until someone turns captions on. */}
        <track src={captions} kind="captions" srcLang="en" label="English" />
        Your browser does not support the video tag.
      </video>
      {!near && (
        <button
          type="button"
          className="footage-hold absolute inset-0 cursor-pointer border-0 bg-transparent p-0"
          onClick={playFromPoster}
          aria-label={`Play video: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- lazy poster must stay the raw file the video element uses */}
          <img
            src={poster}
            alt=""
            width={720}
            height={1280}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            className="h-full w-full object-cover"
          />
          <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-yellow-400 shadow-lg" aria-hidden="true">
            <Play className="ml-1 h-6 w-6 fill-black text-black" />
          </span>
        </button>
      )}
      <noscript>
        <video
          className="absolute inset-0 h-full w-full bg-black object-contain"
          width={720}
          height={1280}
          poster={poster}
          preload="none"
          playsInline
          controls
          aria-label={title}
        >
          <source src={src} type="video/mp4" />
          <track src={captions} kind="captions" srcLang="en" label="English" />
        </video>
      </noscript>
    </div>
  )
}
