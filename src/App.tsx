
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { members, collectivePhotos, type Member } from './members'
import { ResenhaCarousel } from './ResenhaCarousel'
import { CollectiveGallery } from './CollectiveGallery'

type Position = { x: number; y: number }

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
        <span>{number} / 07</span>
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

  return (
    <main className={`site-shell ${remixed ? 'is-remixed' : ''}`}>
      <header className="topbar">
        <a className="wordmark" href="#top" aria-label="Início">
          NÓS<span>!</span>
        </a>

        <p className="issue-tag">
          APRESENTAÇÃO DOS VETERANOS<br />
          07 PESSOAS / 07 PERFIS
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

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="registration-mark top-left">+</div>
        <div className="registration-mark bottom-right">+</div>

        <p className="vertical-note">VETERANOS / CALOUROS / FACULDADE</p>

        <Draggable className="hero-kicker" label="Etiqueta editorial">
          <span>EI,</span><br />
          BIXO!<br />
          OLHA<br />
          AQUI
        </Draggable>

        <Draggable className="portrait-wrap group-poster" label="Cartaz dos veteranos">
          <div className="tape tape-top" />
          <div className="seven-mark">7</div>
          <span className="photo-credit">SEUS FUTUROS VETERANOS</span>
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

        <div className="hero-bottom">
          <p>
            SETE VETERANOS, ALGUMAS HISTÓRIAS<br />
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

      <section className="manifesto" id="manifesto">
        <div className="marquee" aria-hidden="true">
          <div>
            ATENÇÃO, CALOUROS — SEUS VETERANOS ESTÃO AQUI —
            ATENÇÃO, CALOUROS — SEUS VETERANOS ESTÃO AQUI —&nbsp;
          </div>
        </div>

        <div className="manifesto-grid">
          <p className="section-number">[ 01 — ANTES DE TUDO ]</p>

          <h2>
            CHEGARAM<br />
            OS SEUS<br />
            <em>VETERANOS!</em>
          </h2>

          <div className="manifesto-copy">
            <p>
              Se vocês estão chegando agora na faculdade, está na hora de
              conhecer algumas das pessoas que já estavam por aqui.
            </p>

            <p className="typewriter">
              Somos seus veteranos e preparamos essa apresentação para nos
              apresentarmos, mostrar nossas personalidade e histórias.
            </p>

            <p>
              A ideia é simples: vocês conhecem a gente e depois decidem
              de quem querem ser bixos. Sem pressão... ou quase.
            </p>

            <a href="#integrantes">
              BORA CONHECER ESSA GALERA <span aria-hidden="true">↘</span>
            </a>
          </div>

          <div className="black-star" aria-hidden="true">✦</div>
          <p className="margin-scrawl">escolham<br />com sabedoria<br />ou não</p>
        </div>
      </section>

      <section className="members-intro" id="integrantes">
        <p>[ 02 — QUEM SOMOS NÓS? ]</p>

        <h2>
          AGORA<br />
          <span>É A NOSSA</span><br />
          VEZ.
        </h2>

        <div>
          <span> 6 VETERANOS. DIFERENTES PERSONALIDADE.</span>
          <b>07 / 07</b>
        </div>

        <div className="intro-arrow" aria-hidden="true">↓</div>
      </section>

      <div className="member-issues">
        {members.map((member, index) => (
          <MemberSpread
            member={member}
            index={index}
            key={`${member.style}-${index}`}
          />
        ))}
      </div>

      <section className="stories" id="memorias">
        <div className="stories-heading">
          <p>[ 03 — FOTOS, HISTÓRIAS ]</p>

          <h2>
            UM POUCO<br />
            <span>DE NOS.</span><br />
            
          </h2>
        </div>

        <article className="feature-card">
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

        <article className="mini-card yellow-card">
          <span>ARQUIVO 01</span>
          <strong>
            FOTOS<br />
            DA GALERA
          </strong>
          <p>EM BREVE<br />POR AQUI</p>
          <b className="card-plus">+</b>
        </article>

        <article className="mini-card blue-card">
          <span>ARQUIVO 02</span>
          <strong>
            HISTÓRIAS<br />
            E MOMENTOS<br />
            ALEATÓRIOS
          </strong>
          <div className="sound-wave" aria-hidden="true">||||||||||||</div>
        </article>
      </section>

      <section className="collective-section">
        <div className="collective-heading">
          <p>[ 04 — TODO JUNTO, MISTURADO ]</p>
          <h2>
            A TURMA<br />
            <span>INTEIRA.</span>
          </h2>
          <p className="collective-sub">
            UM ÁLBUM DE RECORTES, FITAS E MOMENTOS QUE A GENTE
            JUNTOU NESSE TEMPO TODO.
          </p>
        </div>

        <CollectiveGallery photos={collectivePhotos} />
      </section>

      <section className="finale" id="final">
        <div className="torn-label">AGORA É COM VOCÊS</div>

        <p>[ CHEGOU A HORA DA ESCOLHA ]</p>

        <h2>
          E AÍ,<br />
          JÁ SABE<br />
          <span>DE QUEM?</span>
        </h2>

        <div className="finale-copy">
          <p>
            Agora que vocês já conheceram um pouco da gente, chegou a
            hora de escolher.
          </p>

          <p>
            Pensem bem, conversem entre vocês e escolham com carinho.
            Afinal, essa relação está só começando!
          </p>

          <a className="back-to-top" href="#top">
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
      </section>
    </main>
  )
}
