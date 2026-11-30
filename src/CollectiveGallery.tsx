import { useEffect, useRef } from 'react'
import { type ResenhaPhoto } from './members'

type Scrap = {
  rotate: number
  top: string
  left: string
  width: string
  z: number
  shape: 'a' | 'b' | 'c' | 'd'
}

const layout: Scrap[] = [
  { rotate: -7, top: '4%', left: '6%', width: '26%', z: 4, shape: 'a' },
  { rotate: 5, top: '2%', left: '37%', width: '22%', z: 3, shape: 'b' },
  { rotate: -3, top: '7%', left: '64%', width: '24%', z: 5, shape: 'c' },
  { rotate: 9, top: '30%', left: '20%', width: '30%', z: 6, shape: 'd' },
  { rotate: -5, top: '33%', left: '54%', width: '28%', z: 7, shape: 'a' },
  { rotate: 4, top: '54%', left: '8%', width: '24%', z: 4, shape: 'b' },
  { rotate: -8, top: '57%', left: '38%', width: '26%', z: 5, shape: 'c' },
  { rotate: 6, top: '52%', left: '68%', width: '22%', z: 3, shape: 'd' },
  { rotate: -2, top: '76%', left: '30%', width: '32%', z: 6, shape: 'a' },
]

const shapes: Record<Scrap['shape'], string> = {
  a: 'polygon(2% 1%, 97% 0, 100% 8%, 98% 19%, 100% 31%, 97% 45%, 100% 58%, 98% 73%, 100% 86%, 96% 100%, 81% 97%, 67% 100%, 52% 97%, 37% 100%, 22% 97%, 3% 100%, 1% 87%, 3% 72%, 0 58%, 2% 43%, 0 28%, 3% 14%)',
  b: 'polygon(0 4%, 96% 0, 100% 92%, 4% 100%)',
  c: 'polygon(3% 0, 100% 4%, 96% 100%, 0 96%)',
  d: 'polygon(6% 3%, 92% 0, 100% 10%, 96% 88%, 90% 100%, 8% 96%, 0 92%, 4% 10%)',
}

export function CollectiveGallery({ photos }: { photos: ResenhaPhoto[] }) {
  const scrapbookRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrapbookRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={scrapbookRef} className="collective-scrapbook scroll-reveal" aria-label="Fotos dos veteranos juntos">
      <span className="scrap-ribbon">RETratos da turma</span>
      {photos.map((photo, i) => {
        const scrap = layout[i % layout.length]
        return (
          <figure
            key={`${photo.src}-${i}`}
            className="scrap-photo reveal-scatter"
            style={{
              top: scrap.top,
              left: scrap.left,
              width: scrap.width,
              zIndex: scrap.z,
              '--scrap-rotate': `${scrap.rotate}deg`,
              '--scrap-shape': shapes[scrap.shape],
              '--reveal-delay': `${0.1 + i * 0.12}s`,
            } as React.CSSProperties}
          >
            <i className="scrap-tape" aria-hidden="true" />
            <img src={photo.src} alt={photo.caption} loading="lazy" />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        )
      })}
      <div className="scrap-note" aria-hidden="true">
        <span>esses<br />são a gente</span>
        <svg viewBox="0 0 120 50">
          <path d="M4 32C30 6 48 48 78 18c20-20 34 4 36-12" />
        </svg>
      </div>
    </div>
  )
}
