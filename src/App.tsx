
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { members, collectivePhotos, type Member } from './members'
import { ResenhaCarousel } from './ResenhaCarousel'
import { CollectiveGallery } from './CollectiveGallery'

type Position = { x: number; y: number }

type CursorMode = 'default' | 'text' | 'photo' | 'drag' | 'hidden'

function useCustomCursor() {
  const [pos, setPos] = useState<Position>({ x: -100, y: -100 })
  const [mode, setMode] = useState<CursorMode>('hidden')
  const [clicking, setClicking] = useState(false)
  const rafRef = useRef<number | null>(null)
  const targetRef = useRef<Position>({ x: -100, y: -100 })
  const posRef = useRef<Position>({ x: -100, y: -100 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (!finePointer) return

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
      setMode((prev) => (prev === 'hidden' ? 'default' : prev))
    }
    const onDown = () => setClicking(true)
    const onUp = () => setClicking(false)
    const onLeave = () => setMode('hidden')
    const onEnter = () => setMode('default')
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (!target) return
      const interactive = target.closest(
        '.manifesto-copy p, .manifesto-copy a, .manifesto h2, .manifesto em, .manifesto .typewriter, .margin-scrawl, .manifesto-copy, .member-copy-placeholder, .finale-copy p, .feature-card .card-copy p, .member-quote, .member-quote span, .finale h2, .stories-heading h2, .collective-heading h2, .collective-sub, .members-intro h2, .members-intro p',
      )
      const photo = target.closest(
        '.member-photo-image, .resenha-slide img, .scrap-photo img, .card-image img, .detail-image, .member-photo, .cutout-one, .cutout-two, .scrap-photo',
      )
      const draggable = target.closest('.draggable')
      const button = target.closest('button, a, .menu-button, .remix-button, .nav a')

      if (photo) setMode('photo')
      else if (interactive) setMode('text')
      else if (draggable) setMode('drag')
      else if (button) setMode('default')
      else setMode('default')
    }

    const tick = () => {
      const dx = targetRef.current.x - posRef.current.x
      const dy = targetRef.current.y - posRef.current.y
      posRef.current.x += dx * 0.22
      posRef.current.y += dy * 0.22
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        setPos({ x: posRef.current.x, y: posRef.current.y })
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return { pos, mode, clicking }
}

function CustomCursor() {
  const { pos, mode, clicking } = useCustomCursor()

  return (
    <div
      className={`custom-cursor cursor-mode-${mode} ${clicking ? 'is-clicking' : ''}`}
      aria-hidden="true"
      style={{ '--cursor-x': `${pos.x}px`, '--cursor-y': `${pos.y}px` } as React.CSSProperties}
    >
      <div className="cursor-dot" />
      <div className="cursor-ring" />
      <div className="cursor-label">
        {mode === 'text' && 'LER'}
        {mode === 'photo' && 'VER'}
        {mode === 'drag' && 'ARRASTAR'}
      </div>
    </div>
  )
}

function useScrollReveal() {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.18 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return ref
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return progress
}

function useScrollParallax(strength: number) {
  const ref = useRef<HTMLElement | null>(null)
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const elementCenter = rect.top + rect.height / 2
      setOffset((elementCenter - viewportCenter) * strength)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [strength])
  return { ref, offset }
}

function RevealSection({
  children,
  className = '',
  id,
  as: Tag = 'section',
  revealClass = '',
}: {
  children: React.ReactNode
  className?: string
  id?: string
  as?: 'section' | 'div'
  revealClass?: string
}) {
  const ref = useScrollReveal()
  return (
    <Tag
      ref={ref as React.RefObject<HTMLElement>}
      className={`${className} ${revealClass} scroll-reveal`}
      id={id}
    >
      {children}
    </Tag>
  )
}

function Draggable({
  children,
  className = '',
  label,
}: {
  children: React.ReactNode
  className?: string
  label: string
}) {
  const [position, setPosition] = useState<Position>({ x: 0, y: 0 })
  const drag = useRef({ x: 0, y: 0, originX: 0, originY: 0 })

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    drag.current = {
      x: event.clientX,
      y: event.clientY,
      originX: position.x,
      originY: position.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    setPosition({
      x: drag.current.originX + event.clientX - drag.current.x,
      y: drag.current.originY + event.clientY - drag.current.y,
    })
  }

  return (
    <div
      className={`draggable ${className}`}
      style={{ '--drag-x': `${position.x}px`, '--drag-y': `${position.y}px` } as React.CSSProperties}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={(event) => event.currentTarget.releasePointerCapture(event.pointerId)}
      aria-label={`${label}. Arraste para mover.`}
    >
      {children}
    </div>
  )
}

function spreadVars(style: string): { bg: string; ink: string; accent: string; second: string } {
  const map: Record<string, { bg: string; ink: string; accent: string; second: string }> = {
    gustavo: { bg: '#eee9df', ink: '#11110f', accent: '#ff4d18', second: '#1745d1' },
    paulo: { bg: '#1745d1', ink: '#0b0b0a', accent: '#e9ff28', second: '#ffebe0' },
    marina: { bg: '#f3c7d6', ink: '#191317', accent: '#e52617', second: '#5631a5' },
    gege: { bg: '#d8d5c8', ink: '#111', accent: '#ff521b', second: '#263ed0' },
    bea: { bg: '#e9ff28', ink: '#111', accent: '#1745d1', second: '#ff4d18' },
    victor: { bg: '#0f1010', ink: '#f0eadf', accent: '#ff4d18', second: '#e9ff28' },
    amanda: { bg: '#ff4d18', ink: '#111', accent: '#f0eadf', second: '#e9ff28' },
  }
  return map[style] ?? map.gustavo
}

function MemberSpread({
  member,
  index,
}: {
  member: Member
  index: number
}) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && entry.target.classList.add('is-visible'),
      { threshold: 0.22 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  const number = String(index + 1).padStart(2, '0')
  const vars = spreadVars(member.style)
  const hasGallery = member.gallery.length > 0 && !member.placeholder

  return (
    <section
      ref={sectionRef}
      className={`member-spread member-${member.style}`}
      aria-labelledby={`member-${member.style}`}
    >
      <div className="member-grain" aria-hidden="true" />

      <div className="member-masthead">
        <span>OS VETERANOS / {number}</span>
        <span>CONHEÇA QUEM VEIO ANTES</span>
        <span>{number} / 05</span>
      </div>

      <div className="member-photo cutout-one">
        {member.photo ? (
          <img
            className="member-photo-image"
            src={member.photo}
            alt={`Fotografia de ${member.name}`}
          />
        ) : (
          <div className="photo-placeholder">
            <span>{member.placeholder ? 'EM BREVE' : 'FOTO DO VETERANO'}</span>
            <b>+</b>
          </div>
        )}
        <i className="member-tape" aria-hidden="true" />
      </div>

      <div className="member-photo cutout-two" aria-hidden="true">
        {member.photo ? (
          <img
            className="member-photo-image detail-image"
            src={member.photo}
            alt=""
          />
        ) : (
          <div className="photo-placeholder detail-placeholder">
            <span>OUTRO ÂNGULO</span>
            <b>+</b>
          </div>
        )}
      </div>

      <h2 className="member-name" id={`member-${member.style}`}>
        {member.name.split('').map((letter, letterIndex) => (
          <span
            key={`${letter}-${letterIndex}`}
            style={{ '--letter': letterIndex } as React.CSSProperties}
          >
            {letter}
          </span>
        ))}
      </h2>

      {member.notes.length > 0 && (
        <div className="member-notes">
          {member.notes.map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>
      )}

      <div className="member-stamp">
        <span>VETERANO</span>
        <b>{number}</b>
        <span>DA TURMA</span>
      </div>

      <div className="member-copy-placeholder">
        <span>{member.placeholder ? 'FALTA APRESENTAR' : 'PRAZER, ESSE SOU EU'}</span>
        <p>{member.description}</p>
        {member.quote && (
          <blockquote className="member-quote">
            <span>"</span>
            {member.quote}
          </blockquote>
        )}
        <div />
        <div />
        <div />
        <small>{member.placeholder ? 'APRESENTAÇÃO EM BREVE' : 'PERSONALIDADE, HISTÓRIAS E CURIOSIDADES EM BREVE'}</small>
      </div>

      {hasGallery && (
        <ResenhaCarousel
          photos={member.gallery}
          accent={vars.accent}
          ink={vars.ink}
          bg={vars.bg}
          second={vars.second}
        />
      )}

      <div className="member-scrawl" aria-hidden="true">
        <svg viewBox="0 0 220 130">
          <path d="M4 72C42 22 55 116 96 52c21-33 40 51 74-16 12-24 23-23 44-30M22 112c51-23 101 15 174-17" />
        </svg>
      </div>

      <div className="member-symbol" aria-hidden="true">✦</div>
      <div className="member-index" aria-hidden="true">{number}</div>
    </section>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [remixed, setRemixed] = useState(false)
  const scrollProgress = useScrollProgress()
  const heroParallax = useScrollParallax(-0.15)

  return (
    <>
      <CustomCursor />
      <main className={`site-shell ${remixed ? 'is-remixed' : ''}`}>
      <div className="scroll-progress" aria-hidden="true" style={{ '--scroll-progress': `${scrollProgress * 100}%` } as React.CSSProperties}>
        <div className="scroll-progress-bar" />
      </div>

      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Início">
          NÓS<span>!</span>
        </a>

        <p className="issue-tag">
          APRESENTAÇÃO DOS VETERANOS<br />
          05 PESSOAS / 05 PERFIS
        </p>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
        >
          <span>{menuOpen ? 'FECHAR' : 'ÍNDICE'}</span>
          <i aria-hidden="true" />
        </button>

        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Navegação principal">
          <a href="#manifesto" onClick={() => setMenuOpen(false)}>Antes de tudo</a>
          <a href="#integrantes" onClick={() => setMenuOpen(false)}>Os veteranos</a>
          <a href="#memorias" onClick={() => setMenuOpen(false)}>Fotos e histórias</a>
          <a href="#final" onClick={() => setMenuOpen(false)}>E aí, bixo?</a>
        </nav>
      </header>

      <section
        ref={heroParallax.ref as React.RefObject<HTMLElement>}
        className="hero"
        id="top"
        aria-labelledby="hero-title"
      >
        <div className="hero-parallax-layer" style={{ transform: `translateY(${heroParallax.offset}px)` }}>
          <div className="registration-mark top-left">+</div>
          <div className="registration-mark bottom-right">+</div>

          <p className="vertical-note">VETERANOS / CALOUROS / FACULDADE</p>

          <Draggable className="hero-kicker" label="Etiqueta editorial">
            <span>EI,</span><br />
            BIXO!<br />
            OLHA<br />
            AQUI
          </Draggable>

          <h1 className="hero-title" id="hero-title" aria-label="Prazer, somos seus veteranos">
            <span className="line line-one">PRAZER,</span>
            <span className="line line-two">SOMOS</span>
            <span className="line line-three">SEUS VETS!</span>
          </h1>

          <Draggable className="scribble-note" label="Nota manuscrita">
            <span>sim, somos<br />nós mesmos</span>
            <svg viewBox="0 0 150 65" aria-hidden="true">
              <path d="M5 38C35 7 54 62 84 27c18-20 34 4 58-20M95 43c19-5 34 1 48 15" />
            </svg>
          </Draggable>
        </div>

        <div className="hero-bottom">
          <p>
            CINCO VETERANOS, ALGUMAS HISTÓRIAS<br />
            E VOCÊS PRESTES A ESCOLHER SEUS BIXOS.
          </p>

          <button
            className="remix-button"
            onClick={() => setRemixed(!remixed)}
          >
            {remixed ? 'VOLTAR AO LUGAR' : 'BAGUNÇAR A PÁGINA'}
            <span aria-hidden="true">↻</span>
          </button>
        </div>

        <div className="scroll-sticker">
          <span>CONHEÇA A GENTE</span>
          <b>↓</b>
        </div>
      </section>

      <RevealSection className="manifesto" id="manifesto" revealClass="reveal-rise">
        <div className="marquee" aria-hidden="true">
          <div>
            ATENÇÃO, CALOUROS — SEUS VETERANOS ESTÃO AQUI —
            ATENÇÃO, CALOUROS — SEUS VETERANOS ESTÃO AQUI —&nbsp;
          </div>
        </div>

        <div className="manifesto-grid">
          <p className="section-number reveal-item" style={{ '--reveal-delay': '0.05s' } as React.CSSProperties}>[ 01 — ANTES DE TUDO ]</p>

          <h2 className="reveal-item" style={{ '--reveal-delay': '0.15s' } as React.CSSProperties}>
            CHEGARAM<br />
            OS SEUS<br />
            <em>VETERANOS!</em>
          </h2>

          <div className="manifesto-copy">
            <p className="reveal-item" style={{ '--reveal-delay': '0.25s' } as React.CSSProperties}>
              Se vocês estão chegando agora na faculdade, está na hora de
              conhecer algumas das pessoas que já estavam por aqui.
            </p>

            <p className="typewriter reveal-item" style={{ '--reveal-delay': '0.35s' } as React.CSSProperties}>
              Somos seus veteranos e preparamos essa apresentação para nos
              apresentarmos, mostrar nossas personalidade e histórias.
            </p>

            <p className="reveal-item" style={{ '--reveal-delay': '0.45s' } as React.CSSProperties}>
              A ideia é simples: vocês conhecem a gente e depois decidem
              de quem querem ser bixos. Sem pressão... ou quase.
            </p>

            <a className="reveal-item" style={{ '--reveal-delay': '0.55s' } as React.CSSProperties} href="#integrantes">
              BORA CONHECER ESSA GALERA <span aria-hidden="true">↘</span>
            </a>
          </div>

          <div className="black-star reveal-spin" aria-hidden="true">✦</div>
          <p className="margin-scrawl reveal-item" style={{ '--reveal-delay': '0.3s' } as React.CSSProperties}>escolham<br />com sabedoria<br />ou não</p>
        </div>
      </RevealSection>

      <RevealSection className="members-intro" id="integrantes" revealClass="reveal-slam">
        <p className="reveal-item" style={{ '--reveal-delay': '0.05s' } as React.CSSProperties}>[ 02 — QUEM SOMOS NÓS? ]</p>

        <h2 className="reveal-item" style={{ '--reveal-delay': '0.15s' } as React.CSSProperties}>
          AGORA<br />
          <span>É A NOSSA</span><br />
          VEZ.
        </h2>

        <div>
          <span className="reveal-item" style={{ '--reveal-delay': '0.3s' } as React.CSSProperties}> 5 VETERANOS. DIFERENTES PERSONALIDADES.</span>
          <b className="reveal-item" style={{ '--reveal-delay': '0.4s' } as React.CSSProperties}>05 / 05</b>
        </div>

        <div className="intro-arrow" aria-hidden="true">↓</div>
      </RevealSection>

      <div className="member-issues">
        {members.map((member, index) => (
          <MemberSpread
            member={member}
            index={index}
            key={`${member.style}-${index}`}
          />
        ))}
      </div>

      <RevealSection className="stories" id="memorias" revealClass="reveal-rise">
        <div className="stories-heading">
          <p className="reveal-item" style={{ '--reveal-delay': '0.05s' } as React.CSSProperties}>[ 03 — FOTOS, HISTÓRIAS ]</p>

          <h2 className="reveal-item" style={{ '--reveal-delay': '0.15s' } as React.CSSProperties}>
            UM POUCO<br />
            <span>DE NOS.</span><br />
            
          </h2>
        </div>

        <article className="feature-card reveal-item" style={{ '--reveal-delay': '0.25s' } as React.CSSProperties}>
          <div className="card-image memory-placeholder">
            <span>FOTOS DOS VETERANOS</span>
            <b>+</b>
            <span className="category">EM BREVE</span>
          </div>

          <div className="card-copy">
            <span>ARQUIVO DA GALERA</span>
            <h3>PROVAS DE QUE A GENTE JÁ APRONTOU MUITA COISA.</h3>
            <p>
              Fotos, momentos, histórias da faculdade e
              registros que talvez não devessem ter sido feitos.
            </p>
          </div>
        </article>

        <article className="mini-card yellow-card reveal-item" style={{ '--reveal-delay': '0.4s' } as React.CSSProperties}>
          <span>ARQUIVO 01</span>
          <strong>
            FOTOS<br />
            DA GALERA
          </strong>
          <p>EM BREVE<br />POR AQUI</p>
          <b className="card-plus">+</b>
        </article>

        <article className="mini-card blue-card reveal-item" style={{ '--reveal-delay': '0.5s' } as React.CSSProperties}>
          <span>ARQUIVO 02</span>
          <strong>
            HISTÓRIAS<br />
            E MOMENTOS<br />
            ALEATÓRIOS
          </strong>
          <div className="sound-wave" aria-hidden="true">||||||||||||</div>
        </article>
      </RevealSection>

      <RevealSection className="collective-section" revealClass="reveal-rise">
        <div className="collective-heading">
          <p className="reveal-item" style={{ '--reveal-delay': '0.05s' } as React.CSSProperties}>[ 04 — TODO JUNTO, MISTURADO ]</p>
          <h2 className="reveal-item" style={{ '--reveal-delay': '0.15s' } as React.CSSProperties}>
            A TURMA<br />
            <span>INTEIRA.</span>
          </h2>
          <p className="collective-sub reveal-item" style={{ '--reveal-delay': '0.3s' } as React.CSSProperties}>
            UM ÁLBUM DE RECORTES, FITAS E MOMENTOS QUE A GENTE
            JUNTOU NESSE TEMPO TODO.
          </p>
        </div>

        <CollectiveGallery photos={collectivePhotos} />
      </RevealSection>

      <RevealSection className="finale" id="final" revealClass="reveal-rise">
        <div className="torn-label reveal-item" style={{ '--reveal-delay': '0.05s' } as React.CSSProperties}>AGORA É COM VOCÊS</div>

        <p className="reveal-item" style={{ '--reveal-delay': '0.1s' } as React.CSSProperties}>[ CHEGOU A HORA DA ESCOLHA ]</p>

        <h2 className="reveal-item" style={{ '--reveal-delay': '0.2s' } as React.CSSProperties}>
          E AÍ,<br />
          JÁ SABE<br />
          <span>DE QUEM?</span>
        </h2>

        <div className="finale-copy">
          <p className="reveal-item" style={{ '--reveal-delay': '0.35s' } as React.CSSProperties}>
            Agora que vocês já conheceram um pouco da gente, chegou a
            hora de escolher.
          </p>

          <p className="reveal-item" style={{ '--reveal-delay': '0.45s' } as React.CSSProperties}>
            Pensem bem, conversem entre vocês e escolham com carinho.
            Afinal, essa relação está só começando!
          </p>

          <a className="back-to-top reveal-item" style={{ '--reveal-delay': '0.55s' } as React.CSSProperties} href="#top">
            REVER A APRESENTAÇÃO <span aria-hidden="true">↑</span>
          </a>
        </div>

        <footer>
          <a className="wordmark footer-mark" href="#top">
            NÓS<span>!</span>
          </a>

          <p>
            FEITO PELOS VETERANOS,<br />
            PARA OS FUTUROS BIXOS.
          </p>

          <div>
            <a href="#integrantes">VETERANOS</a>
            <a href="#memorias">FOTOS E HISTÓRIAS</a>
          </div>

          <span>© 2026</span>
        </footer>
      </RevealSection>
    </main>
    </>
  )
}
