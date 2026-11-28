import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import type { ResenhaPhoto } from './members'

const AUTOPLAY_MS = 4200

export function ResenhaCarousel({
  photos,
  accent,
  ink,
  bg,
  second,
}: {
  photos: ResenhaPhoto[]
  accent: string
  ink: string
  bg: string
  second: string
}) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const timer = useRef<number | null>(null)

  const total = photos.length

  const goTo = (next: number, dir: number) => {
    if (total <= 1) return
    setDirection(dir)
    setIndex(((next % total) + total) % total)
  }

  const step = (dir: number) => goTo(index + dir, dir)

  useEffect(() => {
    if (paused || total <= 1) return
    timer.current = window.setTimeout(() => step(1), AUTOPLAY_MS)
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, paused, total])

  if (total === 0) return null

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    ;(e.currentTarget as HTMLDivElement).dataset.startX = String(e.clientX)
  }
  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const start = parseFloat((e.currentTarget as HTMLDivElement).dataset.startX || '0')
    const delta = e.clientX - start
    if (Math.abs(delta) > 48) step(delta < 0 ? 1 : -1)
  }

  return (
    <div
      className="resenha-carousel"
      style={{ '--rc-accent': accent, '--rc-ink': ink, '--rc-bg': bg, '--rc-second': second } as React.CSSProperties}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      role="group"
      aria-roledescription="carrossel"
      aria-label="Fotos de resenha"
    >
      <span className="resenha-tag">RESenha</span>

      <div className="resenha-stage" aria-live="polite">
        {photos.map((photo, i) => (
          <figure
            key={`${photo.src}-${i}`}
            className="resenha-slide"
            data-state={i === index ? 'active' : i === (index - 1 + total) % total ? 'prev' : i === (index + 1) % total ? 'next' : 'far'}
            aria-hidden={i !== index}
          >
            <img src={photo.src} alt={photo.caption} loading="lazy" />
            <figcaption>{photo.caption}</figcaption>
            <i className="resenha-tape" aria-hidden="true" />
          </figure>
        ))}
      </div>

      {total > 1 && (
        <>
          <button
            type="button"
            className="resenha-arrow prev"
            onClick={() => step(-1)}
            aria-label="Foto anterior"
          >
            ‹
          </button>
          <button
            type="button"
            className="resenha-arrow next"
            onClick={() => step(1)}
            aria-label="Próxima foto"
          >
            ›
          </button>

          <div className="resenha-dots" role="tablist" aria-label="Selecionar foto">
            {photos.map((photo, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Foto ${i + 1}: ${photo.caption}`}
                className={`resenha-dot ${i === index ? 'is-active' : ''}`}
                onClick={() => goTo(i, i > index ? 1 : -1)}
              />
            ))}
          </div>

          <span className="resenha-counter">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </>
      )}
    </div>
  )
}
