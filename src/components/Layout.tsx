import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { LogoFull } from './LogoFull'
import { SERVICES } from '@/data/services'
import { LIVE_WALLS } from '@/data/walls'
import { gsap, ScrollSmoother, ScrollTrigger } from '@/lib/gsap'
import { initPageMotion } from '@/lib/pageMotion'

// Cursor color — WOC terracotta, readable on both the white base and dark panels.
const DEFAULT_CURSOR_COLOR = '#E4572E'

// Every page opens on a dark image, so the logo is always light.
const LIGHT = { wFill: '#FFFFFF', oFill: '#FFFFFF', cFill: '#FFFFFF', textFill: '#FFFFFF' }

let firstLoad = true

export default function Layout() {
  const location = useLocation()
  const isSekora = location.pathname.startsWith('/sekora')
  const smootherRef = useRef<ScrollSmoother | null>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  const [loaded, setLoaded] = useState(false)
  const [preloaderGone, setPreloaderGone] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const [cursorColor, setCursorColor] = useState(DEFAULT_CURSOR_COLOR)
  const [cursorHover, setCursorHover] = useState(false)
  const [cursorText, setCursorText] = useState('')
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  // ── Preloader: spinner, then the two halves part ──
  useEffect(() => {
    const a = setTimeout(() => setLoaded(true), 500)
    const b = setTimeout(() => setPreloaderGone(true), 1700)
    return () => { clearTimeout(a); clearTimeout(b) }
  }, [])

  // ── Smooth scroll (desktop only) ──
  useLayoutEffect(() => {
    if (window.innerWidth > 767) {
      smootherRef.current = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 0.9,
        effects: false,
        smoothTouch: 0.1,
        ignoreMobileResize: true,
      })
    }
    return () => { smootherRef.current?.kill(); smootherRef.current = null }
  }, [])

  // ── Per-route: reset scroll, (re)build scroll animations ──
  useLayoutEffect(() => {
    const sm = smootherRef.current
    if (!location.hash) {
      if (sm) sm.scrollTop(0)
      else window.scrollTo(0, 0)
    }
    setMenuOpen(false)

    // First paint sits behind the preloader — hold the animation clock until the halves part.
    let resume: ReturnType<typeof setTimeout> | undefined
    if (firstLoad) {
      firstLoad = false
      gsap.globalTimeline.pause()
      resume = setTimeout(() => gsap.globalTimeline.resume(), 900)
    }

    const dispose = contentRef.current ? initPageMotion(contentRef.current, sm) : () => {}
    const raf = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => {
      if (resume) { clearTimeout(resume); gsap.globalTimeline.resume() }
      cancelAnimationFrame(raf)
      dispose()
    }
  }, [location.pathname])

  // Hash targets (e.g. /services#design)
  useEffect(() => {
    if (!location.hash) return
    const id = location.hash.replace('#', '')
    const t = setTimeout(() => {
      const el = document.getElementById(id)
      if (!el) return
      if (smootherRef.current) smootherRef.current.scrollTo(el, true, 'top 20px')
      else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 120)
    return () => clearTimeout(t)
  }, [location.pathname, location.hash])

  // Content height changes (images, accordions) → keep triggers honest
  useEffect(() => {
    const el = contentRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    let t: ReturnType<typeof setTimeout>
    const ro = new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 200) })
    ro.observe(el)
    return () => { clearTimeout(t); ro.disconnect() }
  }, [])

  // Sekora is its own world — match the page background so overscroll never flashes white
  useEffect(() => {
    document.body.style.background = isSekora ? '#0a0703' : ''
    return () => { document.body.style.background = '' }
  }, [isSekora])

  // Menu: lock page scroll, close on Escape
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [menuOpen])

  // ── Cursor: instant dot + eased trailing ring ──
  useEffect(() => {
    const target = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    const onMove = (e: MouseEvent) => {
      target.x = e.clientX
      target.y = e.clientY
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
    }
    window.addEventListener('mousemove', onMove)
    let raf: number
    const loop = () => {
      ring.x += (target.x - ring.x) * 0.18
      ring.y += (target.y - ring.y) * 0.18
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { window.removeEventListener('mousemove', onMove); cancelAnimationFrame(raf) }
  }, [])

  // Grow over links/buttons; show a label over [data-cursor-text] media
  useEffect(() => {
    const onOver = (e: MouseEvent) => {
      const t = e.target
      if (!(t instanceof HTMLElement)) return
      const label = t.closest<HTMLElement>('[data-cursor-text]')
      setCursorText(label?.dataset.cursorText ?? '')
      setCursorHover(!!t.closest('a, button, [data-cursor-hover]'))
    }
    document.addEventListener('mouseover', onOver)
    return () => document.removeEventListener('mouseover', onOver)
  }, [])

  // Cursor color follows whichever [data-cursor-color] section is mid-viewport
  useEffect(() => {
    setCursorColor(DEFAULT_CURSOR_COLOR)
    const els = document.querySelectorAll<HTMLElement>('[data-cursor-color]')
    const observers: IntersectionObserver[] = []
    els.forEach((el) => {
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setCursorColor(el.dataset.cursorColor || DEFAULT_CURSOR_COLOR) },
        { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
      )
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach((o) => o.disconnect())
  }, [location.pathname])

  const toTop = () => {
    if (smootherRef.current) smootherRef.current.scrollTo(0, true)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const close = () => setMenuOpen(false)

  return (
    <div className={`rx-page${isSekora ? ' rx-page--sk' : ''}`} style={{ fontFamily: 'Geist, system-ui, sans-serif' }}>

      {/* ── Preloader ── */}
      {!preloaderGone && (
        <div className={`rx-preloader${loaded ? ' is-loaded' : ''}`} aria-hidden="true">
          <div className="rx-preloader__spin" />
          <div className="rx-preloader__half rx-preloader__half--l" />
          <div className="rx-preloader__half rx-preloader__half--r" />
        </div>
      )}

      {/* ── Cursor ── */}
      <div ref={ringRef} className="cursor-ring-outer">
        <div className={`cursor-ring-inner${cursorHover || cursorText ? ' hover' : ''}`} style={{ color: cursorColor, opacity: cursorText ? 0 : undefined }} />
        <div className={`rx-cursor-label${cursorText ? ' is-on' : ''}`}>{cursorText}</div>
      </div>
      <div ref={dotRef} className="cursor-dot-outer">
        <div className={`cursor-dot-inner${cursorHover || cursorText ? ' hover' : ''}`} style={{ color: cursorColor }} />
      </div>

      {/* ── Header: logo scrolls away with the page, the Menu pill stays ── */}
      {!isSekora && (
        <>
          <header className="lp-header is-light">
            <Link to="/" className="lp-logo" aria-label="Wall of Creation — home">
              <LogoFull {...LIGHT} />
            </Link>
          </header>

          <button
            type="button"
            className={`lp-menubtn${menuOpen ? ' is-open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="lp-menu"
          >
            <span className="lp-menubtn__label">{menuOpen ? 'Close' : 'Menu'}</span>
            <span className="lp-menubtn__icon" aria-hidden="true"><i /><i /></span>
          </button>

          {/* ── Full-screen menu ── */}
          <div id="lp-menu" className={`lp-menu${menuOpen ? ' is-open' : ''}`} aria-hidden={!menuOpen}>
            <div className="lp-menu__top">
              <Link to="/" className="lp-logo lp-logo--menu" onClick={close} aria-label="Wall of Creation — home">
                <LogoFull {...LIGHT} />
              </Link>
            </div>
            <div className="lp-menu__rule" />
            <div className="lp-menu__grid">
              <nav aria-label="Services" className="lp-menu__col lp-menu__col--a">
                <p className="lp-menu__label">Our services</p>
                <ul className="lp-menu__big">
                  {SERVICES.map((s, i) => (
                    <li key={s.slug} style={{ ['--i' as string]: i }}>
                      <Link to={s.path} onClick={close}>{s.title}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav aria-label="Company" className="lp-menu__col lp-menu__col--b">
                <p className="lp-menu__label"><Link to="/walls" onClick={close}>Explore our Walls →</Link></p>
                <ul className="lp-menu__wallcards">
                  {LIVE_WALLS.map((w, i) => (
                    <li key={w.slug} style={{ ['--i' as string]: i + 1 }}>
                      <Link to={w.path} onClick={close}>
                        <img src={w.image} alt="" loading="lazy" />
                        <span><strong>{w.name}</strong><small>{w.tagline}</small></span>
                      </Link>
                    </li>
                  ))}
                  <li className="lp-menu__soon" style={{ ['--i' as string]: LIVE_WALLS.length + 1 }}>
                    <i aria-hidden="true" />
                    <span><strong>Being built</strong><small>More Walls are on the way.</small></span>
                  </li>
                </ul>
                <p className="lp-menu__label lp-menu__label--gap">Company</p>
                <ul className="lp-menu__mid">
                  {[
                    { label: 'About', to: '/about' },
                    { label: 'Services', to: '/services' },
                    { label: 'Walls', to: '/walls' },
                    { label: 'Sekora', to: '/sekora' },
                    { label: 'Contact', to: '/contact' },
                  ].map((l, i) => (
                    <li key={l.label} style={{ ['--i' as string]: i + 3 }}>
                      <Link to={l.to} onClick={close}>{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <div className="lp-menu__foot">
              <a className="lp-ul" href="mailto:hello@wallofcreation.com">hello@wallofcreation.com</a>
              <span>Based in India, working worldwide.</span>
            </div>
          </div>
        </>
      )}

      {/* ── Page + footer (smooth-scrolled) ── */}
      <div id="smooth-wrapper">
        <div id="smooth-content" ref={contentRef}>
          <main key={location.pathname}><Outlet /></main>

          {!isSekora && (
            <footer className="lp-footer">
              <section className="lp-footer__band" style={{ backgroundImage: 'url(/img/v2/band.webp)' }} data-cursor-color="#E4572E">
                <div className="lp-footer__shade" />
                <div className="lp-wrap lp-footer__grid">
                  <div>
                    <p className="lp-footer__label">Our services</p>
                    <ul className="lp-footer__big">
                      {SERVICES.map((s) => (
                        <li key={s.slug}><Link to={s.path}>{s.title}</Link></li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="lp-footer__label">Explore our Walls</p>
                    <ul className="lp-footer__big lp-footer__big--sm">
                      {LIVE_WALLS.map((w) => (
                        <li key={w.slug}><Link to={w.path}>{w.name}</Link></li>
                      ))}
                      <li className="lp-footer__soon">More Walls are on the way</li>
                      <li><Link to="/sekora">Sekora</Link></li>
                    </ul>
                  </div>
                </div>
              </section>

              <div className="lp-footer__bar">
                <div className="lp-wrap">
                  <div className="lp-footer__nav">
                    <ul>
                      <li><Link to="/services">Services</Link></li>
                      <li><Link to="/walls">Walls</Link></li>
                      <li><Link to="/sekora">Sekora</Link></li>
                      <li><Link to="/about">About</Link></li>
                      <li><Link to="/contact">Contact</Link></li>
                    </ul>
                    <Link to="/" aria-label="Wall of Creation — home"><LogoFull {...LIGHT} /></Link>
                  </div>
                  <div className="lp-footer__rule" />
                  <div className="lp-footer__info">
                    <div>
                      <p>Enquiries</p>
                      <a className="lp-ul" href="mailto:hello@wallofcreation.com">hello@wallofcreation.com</a>
                    </div>
                    <div>
                      <p>The Walls</p>
                      {LIVE_WALLS.map((w) => (
                        <Link key={w.slug} className="lp-ul" to={w.path}>{w.name}</Link>
                      ))}
                      <span className="lp-footer__note">More Walls are on the way</span>
                    </div>
                  </div>
                  <div className="lp-footer__rule" />
                  <div className="lp-footer__base">
                    <span>© 2026 Wall of Creation™. One wall. Many possibilities.</span>
                    <button type="button" onClick={toTop}>Back to top <b aria-hidden="true">↑</b></button>
                    <span />
                  </div>
                </div>
              </div>
            </footer>
          )}
        </div>
      </div>
    </div>
  )
}
