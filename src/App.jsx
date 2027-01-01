import { useEffect, useRef, useState } from 'react'
import { LOCALES } from './locales'
import { getRouteMeta } from './seo'
import AboutPage from './AboutPage'
import GtmArsenalPage from './GtmArsenalPage'
import { registerWebMcpTools } from './webmcp'

const TOPIC_SLUGS = ['manifesto', 'about']

function getBasePath() {
  const base = import.meta.env.BASE_URL || '/'
  return base.endsWith('/') ? base : `${base}/`
}

function buildHref(path) {
  return `${getBasePath()}${path.replace(/^\/+/, '')}`
}

function shouldHandleClientNav(e) {
  return (
    e.button === 0 &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.shiftKey &&
    !e.altKey
  )
}

function getTopicFromHash() {
  if (typeof window === 'undefined') return null
  const match = window.location.hash.match(/^#\/([^/?#]+)/)
  if (match && TOPIC_SLUGS.includes(match[1])) {
    return match[1]
  }
  return null
}

function getTopicFromPathname() {
  if (typeof window === 'undefined') return null
  const base = getBasePath()
  let pathname = window.location.pathname
  if (base !== '/' && pathname.startsWith(base)) {
    pathname = `/${pathname.slice(base.length)}`
  }
  const segment = pathname.replace(/^\/+|\/+$/g, '').split('/')[0]
  if (TOPIC_SLUGS.includes(segment)) {
    return segment
  }
  return null
}

function getTopicFromLocation() {
  return getTopicFromPathname() || getTopicFromHash()
}

function getLocaleFromUrl() {
  if (typeof window === 'undefined') return null
  const searchParam = new URLSearchParams(window.location.search).get('lang')
  if (searchParam === 'vi' || searchParam === 'en') return searchParam
  const hashQueryIndex = window.location.hash.indexOf('?')
  if (hashQueryIndex !== -1) {
    const hashParam = new URLSearchParams(
      window.location.hash.slice(hashQueryIndex + 1)
    ).get('lang')
    if (hashParam === 'vi' || hashParam === 'en') return hashParam
  }
  return null
}

function getInitialLocale(initialLang) {
  if (initialLang === 'vi' || initialLang === 'en') return initialLang
  const urlLang = getLocaleFromUrl()
  if (urlLang) return urlLang
  return 'en'
}

function upsertMetaTag(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`)
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', name)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

function upsertCanonical(href) {
  let link = document.querySelector('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

function upsertJsonLd(jsonLd) {
  let script = document.getElementById('zen-jsonld')
  if (!script) {
    script = document.createElement('script')
    script.id = 'zen-jsonld'
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(jsonLd)
}

function renderTestArt(id, alt) {
  if (id === 'greed') {
    return (
      <svg
        className="triptych-svg"
        viewBox="0 0 300 400"
        role="img"
        aria-label={alt}
      >
        <defs>
          <radialGradient id="art-glow-greed" cx="50%" cy="46%" r="50%">
            <stop offset="0%" stopColor="#c9a25e" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#c9a25e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="150" cy="185" r="118" fill="url(#art-glow-greed)" />
        {/* Rising overflowing waves */}
        <path
          d="M112 204 C104 166, 128 134, 152 110 C166 96, 178 86, 192 78 C178 106, 176 130, 188 158 C196 176, 194 192, 188 204"
          fill="none"
          stroke="#ebe6dc"
          strokeOpacity="0.48"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M126 204 C122 172, 146 146, 166 128 C176 119, 182 110, 188 100 C176 126, 174 150, 178 204"
          fill="none"
          stroke="#c9a25e"
          strokeOpacity="0.88"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M92 208 C118 190, 182 190, 212 212"
          fill="none"
          stroke="#c9a25e"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Rising brass droplets */}
        <circle cx="136" cy="108" r="2.2" fill="#c9a25e" opacity="0.7" />
        <circle cx="164" cy="74" r="1.8" fill="#c9a25e" opacity="0.55" />
        <circle cx="204" cy="120" r="2.5" fill="#ebe6dc" opacity="0.42" />
        <circle cx="116" cy="138" r="1.6" fill="#c9a25e" opacity="0.5" />
        {/* Minimalist dark ceramic vessel */}
        <path
          d="M106 206 H194 L182 222 C206 238, 214 274, 200 304 C192 320, 174 328, 150 328 C126 328, 108 320, 100 304 C86 274, 94 238, 118 222 Z"
          fill="rgba(20, 23, 21, 0.7)"
          stroke="rgba(235, 230, 220, 0.34)"
          strokeWidth="1.25"
        />
        <line
          x1="112"
          y1="328"
          x2="188"
          y2="328"
          stroke="rgba(235, 230, 220, 0.14)"
          strokeWidth="1"
        />
      </svg>
    )
  }

  if (id === 'anger') {
    return (
      <svg
        className="triptych-svg"
        viewBox="0 0 300 400"
        role="img"
        aria-label={alt}
      >
        <defs>
          <radialGradient id="art-glow-anger" cx="50%" cy="54%" r="48%">
            <stop offset="0%" stopColor="#c9a25e" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#c9a25e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="150" cy="220" r="110" fill="url(#art-glow-anger)" />
        {/* Sharp ink-splinter lines radiating upward */}
        <g stroke="#ebe6dc" strokeLinecap="round">
          <line x1="148" y1="210" x2="122" y2="126" strokeOpacity="0.42" strokeWidth="1.2" />
          <line x1="154" y1="208" x2="176" y2="108" strokeOpacity="0.34" strokeWidth="1.1" />
          <line x1="142" y1="212" x2="94" y2="154" strokeOpacity="0.24" strokeWidth="1" />
          <line x1="162" y1="212" x2="212" y2="148" strokeOpacity="0.26" strokeWidth="1" />
        </g>
        <circle cx="116" cy="116" r="1.8" fill="#ebe6dc" opacity="0.38" />
        <circle cx="184" cy="96" r="2.2" fill="#c9a25e" opacity="0.65" />
        <circle cx="198" cy="134" r="1.5" fill="#ebe6dc" opacity="0.3" />
        {/* Solitary fractured dark tea bowl */}
        <path
          d="M72 215 Q78 308 150 308 Q222 308 228 215 Z"
          fill="rgba(20, 23, 21, 0.72)"
          stroke="rgba(235, 230, 220, 0.34)"
          strokeWidth="1.25"
        />
        <ellipse
          cx="150"
          cy="215"
          rx="78"
          ry="11"
          fill="rgba(13, 15, 14, 0.85)"
          stroke="rgba(235, 230, 220, 0.24)"
          strokeWidth="1"
        />
        {/* Jagged antique-brass kintsugi crack */}
        <path
          d="M148 216 L156 238 L142 258 L158 278 L147 307"
          fill="none"
          stroke="#c9a25e"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M149 258 L128 272"
          fill="none"
          stroke="#c9a25e"
          strokeOpacity="0.65"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
        <line
          x1="122"
          y1="308"
          x2="178"
          y2="308"
          stroke="rgba(235, 230, 220, 0.16)"
          strokeWidth="1"
        />
      </svg>
    )
  }

  return (
    <svg
      className="triptych-svg"
      viewBox="0 0 300 400"
      role="img"
      aria-label={alt}
    >
      <defs>
        <radialGradient id="art-glow-delusion" cx="50%" cy="44%" r="48%">
          <stop offset="0%" stopColor="#c9a25e" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#c9a25e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="175" r="112" fill="url(#art-glow-delusion)" />
      {/* Misty nested circular spiral */}
      <g className="delusion-spiral" fill="none" strokeLinecap="round">
        <circle
          cx="150"
          cy="175"
          r="76"
          stroke="rgba(235, 230, 220, 0.18)"
          strokeWidth="1"
          strokeDasharray="18 14 42 12"
        />
        <circle
          cx="150"
          cy="175"
          r="56"
          stroke="rgba(201, 162, 94, 0.52)"
          strokeWidth="1.25"
          strokeDasharray="88 26 24 22"
        />
        <circle
          cx="150"
          cy="175"
          r="36"
          stroke="rgba(235, 230, 220, 0.34)"
          strokeWidth="1.1"
          strokeDasharray="52 18 14 14"
        />
        <circle
          cx="150"
          cy="175"
          r="16"
          stroke="rgba(201, 162, 94, 0.72)"
          strokeWidth="1.2"
          strokeDasharray="36 16"
        />
        <circle cx="150" cy="175" r="2.2" fill="#c9a25e" />
      </g>
      {/* Fogged horizontal water-mirror line */}
      <line
        x1="46"
        y1="272"
        x2="254"
        y2="272"
        stroke="rgba(235, 230, 220, 0.22)"
        strokeWidth="1"
      />
      {/* Muted brass ripple arcs below */}
      <g fill="none" stroke="#c9a25e" strokeLinecap="round">
        <ellipse cx="150" cy="296" rx="68" ry="8" strokeOpacity="0.32" strokeWidth="1" />
        <ellipse cx="150" cy="312" rx="46" ry="5.5" strokeOpacity="0.2" strokeWidth="1" />
        <ellipse cx="150" cy="326" rx="26" ry="3" strokeOpacity="0.12" strokeWidth="1" />
      </g>
    </svg>
  )
}

export default function App({ initialTopic, initialLang } = {}) {
  const [lang, setLang] = useState(() => getInitialLocale(initialLang))
  const [activeTopic, setActiveTopic] = useState(() =>
    initialTopic !== undefined ? initialTopic : getTopicFromLocation()
  )
  const [activeSmile, setActiveSmile] = useState(0)
  const [pauseStack, setPauseStack] = useState(false)
  const [openTest, setOpenTest] = useState(null)
  const [flowTab, setFlowTab] = useState('inflow')
  const [openFlowRow, setOpenFlowRow] = useState(null)
  const dragStartX = useRef(null)
  const langRef = useRef(lang)
  langRef.current = lang
  const t = LOCALES[lang]
  const activeFlow = t.flow[flowTab]
  const smileBase = `${import.meta.env.BASE_URL}smiles/`
  const smileCount = t.smiles.length

  const selectFlow = (tab) => {
    setFlowTab(tab)
    setOpenFlowRow(null)
  }

  const navigateTo = (topicKey) => {
    const targetPath = buildHref(topicKey ? `${topicKey}/` : '')
    const nextUrl = `${targetPath}${window.location.search}`
    if (
      `${window.location.pathname}${window.location.search}` !== nextUrl ||
      window.location.hash
    ) {
      window.history.pushState(null, '', nextUrl)
    }
    setActiveTopic(topicKey)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  useEffect(() => {
    return registerWebMcpTools({
      navigateTo,
      setLang,
      getLang: () => langRef.current,
    })
  }, [])

  useEffect(() => {
    if (getLocaleFromUrl()) return
    try {
      const saved = window.localStorage.getItem('zen-labs-lang')
      if (saved === 'vi' || saved === 'en') {
        setLang(saved)
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }, [])

  useEffect(() => {
    const syncLocation = () => {
      const urlLang = getLocaleFromUrl()
      if (urlLang) setLang(urlLang)

      const legacyHashTopic = getTopicFromHash()
      if (legacyHashTopic) {
        const cleanPath = buildHref(`${legacyHashTopic}/`)
        const search = new URLSearchParams(window.location.search)
        if (urlLang) search.set('lang', urlLang)
        const qs = search.toString()
        window.history.replaceState(
          null,
          '',
          `${cleanPath}${qs ? `?${qs}` : ''}`
        )
        setActiveTopic(legacyHashTopic)
        window.scrollTo({ top: 0, behavior: 'auto' })
        return
      }

      const nextTopic = getTopicFromPathname()
      setActiveTopic(nextTopic)
      if (nextTopic && nextTopic !== 'manifesto') {
        window.scrollTo({ top: 0, behavior: 'auto' })
        return
      }
      if (nextTopic === 'manifesto') {
        if (window.location.hash === '#money-making') {
          setFlowTab('inflow')
          setOpenFlowRow(null)
          return
        } else if (window.location.hash === '#money-control') {
          setFlowTab('outflow')
          setOpenFlowRow(null)
          return
        }
        window.scrollTo({ top: 0, behavior: 'auto' })
        return
      }
    }
    syncLocation()
    window.addEventListener('popstate', syncLocation)
    window.addEventListener('hashchange', syncLocation)
    return () => {
      window.removeEventListener('popstate', syncLocation)
      window.removeEventListener('hashchange', syncLocation)
    }
  }, [])

  const stepSmile = (delta) => {
    setActiveSmile((prev) => (prev + delta + smileCount) % smileCount)
  }

  const handlePointerDown = (e) => {
    dragStartX.current = e.clientX
    setPauseStack(true)
  }

  const handlePointerUp = (e) => {
    if (dragStartX.current !== null) {
      const dx = e.clientX - dragStartX.current
      if (Math.abs(dx) > 36) stepSmile(dx < 0 ? 1 : -1)
    }
    dragStartX.current = null
    setPauseStack(false)
  }

  const handlePointerCancel = () => {
    dragStartX.current = null
    setPauseStack(false)
  }

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (reducedMotion || pauseStack) return
    const timer = window.setInterval(() => {
      setActiveSmile((prev) => (prev + 1) % smileCount)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [pauseStack, smileCount])

  useEffect(() => {
    document.documentElement.lang = lang
    const meta = getRouteMeta(activeTopic, lang)
    document.title = meta.title
    upsertMetaTag('description', meta.description)
    if (meta.keywords) upsertMetaTag('keywords', meta.keywords)
    upsertCanonical(meta.canonicalUrl)
    upsertJsonLd(meta.jsonLd)
    const url = new URL(window.location.href)
    if (url.searchParams.get('lang') !== lang && (url.searchParams.has('lang') || lang !== 'en')) {
      url.searchParams.set('lang', lang)
      window.history.replaceState(null, '', url)
    }
    try {
      window.localStorage.setItem('zen-labs-lang', lang)
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
  }, [lang, activeTopic])

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')
    if (!targets.length) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [activeTopic])

  return (
    <>
      <header className="site-header">
        <div className="wrap header-inner">
          <a
            className="brand"
            href={buildHref('/')}
            onClick={(e) => {
              if (!shouldHandleClientNav(e)) return
              e.preventDefault()
              navigateTo(null)
            }}
          >
            <img
              className="brand-logo"
              src={buildHref('logo.svg')}
              alt=""
              width="24"
              height="24"
              aria-hidden="true"
            />
            ZEN LABS
          </a>
          <div className="header-right">
            <nav className="nav" aria-label={t.navLabel}>
              <a
                href={buildHref('/')}
                className={!activeTopic ? 'is-active' : undefined}
                aria-current={!activeTopic ? 'page' : undefined}
                onClick={(e) => {
                  if (!shouldHandleClientNav(e)) return
                  e.preventDefault()
                  navigateTo(null)
                }}
              >
                {t.nav.gtmArsenal}
              </a>
              <a
                href={buildHref('/manifesto/')}
                className={activeTopic === 'manifesto' ? 'is-active' : undefined}
                aria-current={activeTopic === 'manifesto' ? 'page' : undefined}
                onClick={(e) => {
                  if (!shouldHandleClientNav(e)) return
                  e.preventDefault()
                  navigateTo('manifesto')
                }}
              >
                {t.nav.manifesto}
              </a>
              <a
                href={buildHref('/about/')}
                className={activeTopic === 'about' ? 'is-active' : undefined}
                aria-current={activeTopic === 'about' ? 'page' : undefined}
                onClick={(e) => {
                  if (!shouldHandleClientNav(e)) return
                  e.preventDefault()
                  navigateTo('about')
                }}
              >
                {t.nav.about}
              </a>
            </nav>
            <div className="lang-switch" role="group" aria-label={t.langLabel}>
              <button
                type="button"
                className={`lang-btn mono${lang === 'en' ? ' is-active' : ''}`}
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <span className="lang-sep mono" aria-hidden="true">
                /
              </span>
              <button
                type="button"
                className={`lang-btn mono${lang === 'vi' ? ' is-active' : ''}`}
                aria-pressed={lang === 'vi'}
                onClick={() => setLang('vi')}
              >
                VI
              </button>
            </div>
          </div>
        </div>
      </header>

      {!activeTopic ? (
        <GtmArsenalPage t={t} onNavigate={navigateTo} />
      ) : activeTopic === 'about' ? (
        <AboutPage t={t} />
      ) : (
        <main id="top">
          <section className="hero" aria-label={t.hero.ariaLabel}>
            <div className="wrap">
              <h1 className="hero-title" data-reveal>
                {t.hero.title}
              </h1>
              <p className="hero-subtitle" data-reveal>
                {t.hero.subtitle}
              </p>

            <div
              id="the-cycle"
              className="enso-band"
              aria-label={t.hero.cycleAriaLabel}
              data-reveal
            >
              <div className="enso-stage">
                <svg
                  className="cycle-svg"
                  viewBox="0 0 420 420"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="enso-glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#c9a25e" stopOpacity="0.09" />
                      <stop
                        offset="55%"
                        stopColor="#c9a25e"
                        stopOpacity="0.02"
                      />
                      <stop offset="100%" stopColor="#c9a25e" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient
                      id="enso-silk"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop
                        offset="0%"
                        stopColor="#c9a25e"
                        stopOpacity="0.15"
                      />
                      <stop
                        offset="50%"
                        stopColor="#e2c385"
                        stopOpacity="0.95"
                      />
                      <stop
                        offset="100%"
                        stopColor="#c9a25e"
                        stopOpacity="0.2"
                      />
                    </linearGradient>
                    <filter
                      id="bead-glow"
                      x="-150%"
                      y="-150%"
                      width="400%"
                      height="400%"
                    >
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <circle cx="210" cy="210" r="196" fill="url(#enso-glow)" />
                  <circle className="cycle-breath" cx="210" cy="210" r="154" />
                  <circle className="cycle-track" cx="210" cy="210" r="138" />
                  <circle
                    className="cycle-flow cycle-flow--a"
                    cx="210"
                    cy="210"
                    r="138"
                  />
                  <circle
                    className="cycle-flow cycle-flow--b"
                    cx="210"
                    cy="210"
                    r="138"
                  />
                  <g className="cycle-orbit">
                    <circle
                      className="cycle-bead"
                      cx="210"
                      cy="72"
                      r="3"
                      filter="url(#bead-glow)"
                    />
                  </g>
                </svg>

                <div className="cycle-center" aria-hidden="true">
                  <strong>{t.hero.centerTitle}</strong>
                  <span className="mono">{t.hero.centerSub}</span>
                </div>

                {t.cycleNodes.map((node) => (
                  <a
                    key={node.index}
                    href={node.href}
                    className={`cycle-node ${node.pos}`}
                    aria-label={`${t.hero.readPartPrefix} ${node.index}: ${node.label}`}
                    onClick={() => {
                      if (node.href === '#money-making') selectFlow('inflow')
                      if (node.href === '#money-control') selectFlow('outflow')
                    }}
                  >
                    <span className="cycle-pip" aria-hidden="true" />
                    <span className="cycle-node-index mono">{node.index}</span>
                    <span className="cycle-node-label">{node.label}</span>
                    {node.sub && node.pos !== 'cycle-node--top' && (
                      <span className="cycle-node-vi">{node.sub}</span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="flow-thread" aria-hidden="true" />

        <section
          className="overview"
          id="cycle"
          aria-label={t.overview.ariaLabel}
        >
          <div className="wrap">
            <div className="overview-intro" data-reveal>
              <h2 className="overview-headline">{t.overview.headline}</h2>

              <div
                className="smile-carousel"
                role="region"
                aria-label={t.overview.smilesAriaLabel}
                onMouseEnter={() => setPauseStack(true)}
                onMouseLeave={handlePointerCancel}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
              >
                {t.smiles.map((item, idx) => {
                  let rel = (idx - activeSmile + smileCount) % smileCount
                  if (rel > smileCount / 2) rel -= smileCount
                  const slot =
                    rel === 0
                      ? 'center'
                      : rel === -1
                        ? 'left'
                        : rel === 1
                          ? 'right'
                          : 'hidden'
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="smile-card"
                      data-slot={slot}
                      tabIndex={slot === 'hidden' ? -1 : 0}
                      aria-hidden={slot === 'hidden'}
                      aria-label={item.alt}
                      onClick={() => {
                        if (slot === 'left') stepSmile(-1)
                        if (slot === 'right') stepSmile(1)
                      }}
                    >
                      <img
                        src={`${smileBase}${item.file}`}
                        alt={item.alt}
                        draggable="false"
                        loading="lazy"
                      />
                    </button>
                  )
                })}
              </div>

              <div
                className="smile-dots"
                role="tablist"
                aria-label={t.overview.smilesAriaLabel}
              >
                {t.smiles.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeSmile === idx}
                    aria-label={item.label}
                    className={`smile-dot${activeSmile === idx ? ' is-active' : ''}`}
                    onClick={() => setActiveSmile(idx)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="flow-thread" aria-hidden="true" />

        <section className="part" id="realizations">
          <div className="wrap">
            <div className="part-head part-head--center" data-reveal>
              <p className="part-label mono">{t.realizations.label}</p>
              <h2 className="part-title">{t.realizations.title}</h2>
            </div>

            <div
              className="broken-flow"
              aria-label={t.realizations.flowAriaLabel}
              data-reveal
            >
              <svg
                className="broken-flow-svg"
                viewBox="0 0 720 72"
                aria-hidden="true"
              >
                <line x1="20" y1="36" x2="178" y2="36" className="bf-line" />
                <line x1="214" y1="36" x2="342" y2="36" className="bf-line" />
                <line x1="378" y1="36" x2="506" y2="36" className="bf-line" />
                <line x1="542" y1="36" x2="700" y2="36" className="bf-line" />
                {/* Locking tight: rock */}
                <g className="bf-break" strokeLinejoin="round">
                  <path d="M181 46 L186 30 L198 24 L210 32 L212 46 Z" />
                  <path d="M198 24 L195 36 L210 32" opacity="0.65" />
                </g>
                {/* Drifting: water flow */}
                <g className="bf-break">
                  <path d="M344 31 Q352 24 360 31 T376 31" />
                  <path d="M344 41 Q352 34 360 41 T376 41" opacity="0.72" />
                </g>
                {/* Burning out: flame */}
                <g className="bf-break" strokeLinejoin="round">
                  <path d="M524 21 C532 30 534 39 529 45 C526 48 522 48 519 45 C514 39 516 30 524 21 Z" />
                  <path d="M524 33 C527 37 527 42 524 44 C521 42 521 37 524 33 Z" opacity="0.68" />
                </g>
              </svg>

              <div className="flow-poles mono" aria-hidden="true">
                {t.realizations.flowPoles.map((pole) => (
                  <span key={pole}>{pole}</span>
                ))}
              </div>

              <div className="stuck-tags">
                {t.realizations.stuckTags.map((tag) => (
                  <span className="stuck-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <blockquote className="pull-quote pull-quote--center" data-reveal>
              {t.realizations.quote}
            </blockquote>

            <div
              className="triptych-grid"
              aria-label={t.realizations.testsAriaLabel}
              data-reveal
            >
              {t.mindTests.map((test) => {
                const isOpen = openTest === test.id
                return (
                  <button
                    key={test.id}
                    type="button"
                    className={`triptych-card${isOpen ? ' is-open' : ''}`}
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenTest((prev) => (prev === test.id ? null : test.id))
                    }
                  >
                    <div className="triptych-art">
                      {renderTestArt(test.id, test.alt)}
                    </div>
                    <span className="mono test-index">{test.index}</span>
                    <h3>{test.title}</h3>
                    <p className="triptych-short">{test.short}</p>
                    <div className="triptych-body" aria-hidden={!isOpen}>
                      <p>{test.body}</p>
                    </div>
                    <span className="mono triptych-hint">
                      {isOpen ? '−' : `+ ${t.realizations.expandHint}`}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <div className="flow-thread" aria-hidden="true" />

        <section
          className="part flow-stage"
          id="money-flow"
          aria-label={t.flow.ariaLabel}
        >
          <span id="money-making" className="flow-anchor" aria-hidden="true" />
          <span id="money-control" className="flow-anchor" aria-hidden="true" />
          <div className="wrap" data-reveal>
            <div
              className="flow-tabs"
              role="tablist"
              aria-label={t.flow.tablistLabel}
            >
              <button
                type="button"
                role="tab"
                aria-selected={flowTab === 'inflow'}
                className={`flow-tab mono${flowTab === 'inflow' ? ' is-active' : ''}`}
                onClick={() => selectFlow('inflow')}
              >
                {t.flow.inflow.tab}
              </button>
              <span className="flow-tab-sep" aria-hidden="true">
                ↔
              </span>
              <button
                type="button"
                role="tab"
                aria-selected={flowTab === 'outflow'}
                className={`flow-tab mono${flowTab === 'outflow' ? ' is-active' : ''}`}
                onClick={() => selectFlow('outflow')}
              >
                {t.flow.outflow.tab}
              </button>
            </div>

            <svg
              className="flow-cue"
              viewBox="0 0 360 44"
              aria-hidden="true"
            >
              <line
                x1="24"
                y1="22"
                x2="336"
                y2="22"
                className="flow-cue-line"
              />
              <circle cx="180" cy="22" r="3.5" className="flow-cue-dot" />
              {flowTab === 'inflow' ? (
                <g className="flow-cue-mark">
                  <path d="M108 14 L118 22 L108 30" />
                  <path d="M140 16 L148 22 L140 28" />
                  <path d="M252 14 L242 22 L252 30" />
                  <path d="M220 16 L212 22 L220 28" />
                </g>
              ) : (
                <g className="flow-cue-mark">
                  <path d="M148 16 L140 22 L148 28" />
                  <path d="M118 14 L108 22 L118 30" />
                  <path d="M212 16 L220 22 L212 28" />
                  <path d="M242 14 L252 22 L242 30" />
                </g>
              )}
            </svg>

            <div className="part-head part-head--center flow-head">
              <h2 className="part-title">{activeFlow.title}</h2>
              <p className="flow-lead">{activeFlow.lead}</p>
            </div>

            <div className="flow-list">
              {activeFlow.items.map((item) => {
                const isOpen = openFlowRow === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`flow-row${isOpen ? ' is-open' : ''}`}
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenFlowRow((prev) =>
                        prev === item.id ? null : item.id
                      )
                    }
                  >
                    <div className="flow-row-head">
                      <span className="mono flow-row-label">{item.label}</span>
                      <span className="flow-row-value">{item.value}</span>
                      <span className="mono flow-toggle" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </div>
                    <div className="flow-row-detail" aria-hidden={!isOpen}>
                      <p>{item.detail}</p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <div className="flow-thread" aria-hidden="true" />

        <section className="closing" id="middle-way">
          <div className="wrap" data-reveal>
            <h2 className="closing-title">{t.closing.title}</h2>
            <p className="closing-body">{t.closing.body}</p>
            <a className="loop-return" href="#the-cycle">
              <svg
                className="loop-return-icon"
                viewBox="0 0 36 36"
                aria-hidden="true"
              >
                <path d="M27.5 14.5 A10.5 10.5 0 1 1 23 8.8" />
                <path d="M18.5 7.5 L23.5 8.8 L22 13.8" />
              </svg>
              <span className="mono">{t.closing.returnLabel}</span>
            </a>
          </div>
        </section>
      </main>
      )}

      <footer className="site-footer">
        <div className="wrap footer-inner mono">
          <span>ZEN LABS</span>
          <div className="footer-links">
            <a
              className="footer-icon-link"
              href="https://github.com/GTM-Zen-Labs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Zen Labs on GitHub"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
