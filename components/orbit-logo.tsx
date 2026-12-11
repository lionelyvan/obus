'use client'

import Image from 'next/image'

interface OrbitLogoProps {
  src?: string
  alt?: string
  /** Number of stacked slices that give the flat logo physical thickness. */
  layers?: number
  /** Seconds for one full turn on its axis. */
  spinSeconds?: number
  /** Seconds for one float cycle (up and back down). */
  floatSeconds?: number
  /** Axial tilt in degrees — the Earth's is 23.5°. */
  tilt?: number
  /** Nominal rendered width in px — only used to size the slab's depth. */
  size?: number
  /** Total thickness of the slab, as a fraction of the logo's width. */
  thickness?: number
  /** Perspective distance in px (lower = more dramatic). */
  perspective?: number
  /** Soft ground shadow that breathes with the float. */
  shadow?: boolean
  priority?: boolean
  sizes?: string
  className?: string
}

/**
 * The logo as a small floating "planet": a tilted axis, a constant spin,
 * and a gentle hover. Fills its parent, so size it from the outside.
 */
export function OrbitLogo({
  src = '/obus.jpg',
  alt = 'OBUS logo',
  layers = 7,
  spinSeconds = 14,
  floatSeconds = 6,
  tilt = 23.5,
  size = 100,
  thickness = 0.06,
  perspective = 900,
  shadow = false,
  priority = false,
  sizes = '160px',
  className = '',
}: OrbitLogoProps) {
  const count = Math.max(2, layers)
  const mid = (count - 1) / 2

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative h-full w-full ${className}`}
      style={
        {
          perspective: `${perspective}px`,
          '--orbit-spin': `${spinSeconds}s`,
          '--orbit-float': `${floatSeconds}s`,
        } as React.CSSProperties
      }
    >
      <div className="orbit-float orbit-3d absolute inset-0">
        <div className="orbit-3d absolute inset-0" style={{ transform: `rotateZ(${tilt}deg)` }}>
          <div className="orbit-spin orbit-3d absolute inset-0">
            {Array.from({ length: count }).map((_, i) => {
              const offset = (i - mid) / mid // -1 … 1
              const isFace = i === 0 || i === count - 1
              return (
                <div
                  key={i}
                  className="absolute inset-0"
                  style={{
                    // Slices sit at slightly different depths; the inner ones are
                    // darkened so the rim reads as metal edge, not a smear.
                    transform: `translateZ(${(offset * size * thickness) / 2}px)`,
                    filter: isFace ? undefined : 'brightness(0.55) contrast(1.1)',
                  }}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes={sizes}
                    priority={priority && i === count - 1}
                    draggable={false}
                    className="object-contain select-none pointer-events-none"
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {shadow && (
        <div
          aria-hidden
          className="orbit-shadow absolute left-1/2 -bottom-[14%] h-[7%] w-[62%] -translate-x-1/2 rounded-[50%] bg-foreground blur-md"
        />
      )}
    </div>
  )
}
