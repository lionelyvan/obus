'use client'

import { useState } from 'react'
import Image from 'next/image'

/** Project screenshot with a graceful fallback if the image file is missing. */
export function ProjectVisual({
  src,
  title,
  sizes,
  className = '',
  priority = false,
}: {
  src: string
  title: string
  sizes: string
  className?: string
  priority?: boolean
}) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-secondary via-background to-secondary">
        <span className="px-6 text-center text-2xl font-semibold tracking-tight text-muted-foreground">
          {title}
        </span>
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={title}
      fill
      priority={priority}
      sizes={sizes}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
