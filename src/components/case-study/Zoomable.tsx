import { useEffect, useId, useRef, useState } from 'react'
import { getLenisInstance } from '../../lib/lenis'
import { cn } from '../../lib/cn'

interface ZoomableProps {
  src: string
  alt: string
  /** Caption shown under the image and in the enlarged view. */
  caption?: string
  className?: string
  imgClassName?: string
  /** Keep pixel art crisp when scaled. */
  pixelated?: boolean
  /** Fixed frame ratio (e.g. "16 / 9"): the image is contained inside it, so
   *  artifacts of different proportions can line up at the same size. */
  aspect?: string
  /** Classes for the clickable frame (border, background…). */
  frameClassName?: string
}

/**
 * A design artifact that can be opened full size. Detailed component
 * mockups stay legible on a phone: tap to see them at full resolution.
 * The trigger is a real <button>; the enlarged view is a modal dialog with
 * Esc / close button, focus kept inside and returned afterwards.
 */
export function Zoomable({ src, alt, caption, className, imgClassName, pixelated, aspect, frameClassName }: ZoomableProps) {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const lenis = getLenisInstance()
    lenis?.stop()
    closeRef.current?.focus()
    const trigger = triggerRef.current
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
      // Only one focusable control inside, so Tab stays on it.
      if (e.key === 'Tab') {
        e.preventDefault()
        closeRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
      lenis?.start()
      trigger?.focus()
    }
  }, [open])

  return (
    <figure className={cn('flex flex-col gap-2', className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={cn('group relative block w-full cursor-zoom-in overflow-hidden rounded-[10px] text-left', frameClassName)}
        style={aspect ? { aspectRatio: aspect } : undefined}
        aria-label={`Enlarge image: ${alt}`}
      >
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className={cn(
            aspect ? 'absolute inset-0 h-full w-full object-contain' : 'block h-auto w-full',
            pixelated && '[image-rendering:pixelated]',
            imgClassName,
          )}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-graphite opacity-80 shadow-sm transition-opacity group-hover:opacity-100"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="6" />
            <path d="m20 20-4.5-4.5M11 8.5v5M8.5 11h5" />
          </svg>
        </span>
      </button>
      {caption && <figcaption className="text-[13.5px] leading-snug text-graphite-soft">{caption}</figcaption>}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[120] flex flex-col bg-[#1d1716]/90 p-3 sm:p-8"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setOpen(false)
          }}
        >
          <div className="flex items-center justify-between gap-4 pb-3 text-white">
            <p id={titleId} className="text-[14px] leading-snug text-white/90">
              {caption ?? alt}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 focus-visible:outline-white"
              aria-label="Close enlarged image"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </div>
          {/* Scrollable in both directions so a wide artifact can be panned on a phone. */}
          <div
            className="min-h-0 flex-1 overflow-auto rounded-[8px]"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setOpen(false)
            }}
          >
            <img
              src={src}
              alt={alt}
              className={cn(
                'mx-auto block h-auto max-w-none rounded-[6px] bg-white sm:max-w-full',
                'w-[min(1600px,180vw)] sm:w-auto',
                pixelated && '[image-rendering:pixelated]',
              )}
            />
          </div>
        </div>
      )}
    </figure>
  )
}
