'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function BeforeAfter() {
  const [pos, setPos] = useState(50)

  return (
    <div>
      <div className="ba" style={{ ['--pos' as string]: `${pos}%` }}>
        <Image
          src="/images/jobs/IMG_6954.jpeg"
          alt="Hallway before the cleanout, with stacked bins and carpet"
          fill
          priority
          sizes="(min-width: 900px) 480px, 100vw"
        />
        <Image
          className="aft"
          src="/images/jobs/IMG_6994.jpeg"
          alt="Hallway after carpet removal, with hardwood showing"
          fill
          sizes="(min-width: 900px) 480px, 100vw"
        />
        <span className="tag l">Before</span>
        <span className="tag r">After</span>
        <div className="bar" />
        <div className="knob" aria-hidden="true">‹›</div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          aria-label="Drag to compare before and after"
          onChange={(event) => setPos(Number(event.target.value))}
        />
      </div>
      <p className="ba-cap">Estate cleanout. Drag to compare.</p>
    </div>
  )
}
