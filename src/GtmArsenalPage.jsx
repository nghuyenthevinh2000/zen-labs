import { useEffect, useState } from 'react'

function shouldHandleClientNav(e) {
  return (
    e.button === 0 &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.shiftKey &&
    !e.altKey
  )
}

function withBase(path) {
  const base = import.meta.env.BASE_URL || '/'
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  const cleanPath = path.replace(/^\/+/, '')
  return `${cleanBase}${cleanPath}`
}

export default function GtmArsenalPage({ t, onNavigate }) {
  const { gtm } = t
  const [agentsRunning, setAgentsRunning] = useState(247)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAgentsRunning(Math.floor(Math.random() * 991) + 10)
    }, 1800)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <main id="top" className="gtm-page">
      <section className="gtm-hero" aria-label={gtm.hero.ariaLabel}>
        <div className="wrap gtm-hero-grid">
          <div className="gtm-hero-copy" data-reveal>
            <h1 className="gtm-hero-title">{gtm.hero.title}</h1>
            <p className="gtm-hero-lead">{gtm.hero.subtitle}</p>
            <div className="gtm-hero-actions">
              <a className="btn-primary" href={gtm.hero.primaryAction.href}>
                {gtm.hero.primaryAction.label}
              </a>
              <a
                className="btn-secondary"
                href={withBase('/manifesto/')}
                onClick={(e) => {
                  if (!shouldHandleClientNav(e)) return
                  e.preventDefault()
                  onNavigate('manifesto')
                }}
              >
                {gtm.hero.secondaryAction.label}
              </a>
            </div>
          </div>

          <aside
            className="gtm-panel gtm-panel--cycle"
            aria-label={gtm.cycle.label}
            data-reveal
          >
            <div className="enso-stage enso-stage--compact">
              <svg
                className="cycle-svg"
                viewBox="0 0 420 420"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="gtm-enso-glow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#c9a25e" stopOpacity="0.09" />
                    <stop
                      offset="55%"
                      stopColor="#c9a25e"
                      stopOpacity="0.02"
                    />
                    <stop offset="100%" stopColor="#c9a25e" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient
                    id="gtm-enso-silk"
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
                    id="gtm-bead-glow"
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

                <circle cx="210" cy="210" r="196" fill="url(#gtm-enso-glow)" />
                <circle className="cycle-breath" cx="210" cy="210" r="154" />
                <circle className="cycle-track" cx="210" cy="210" r="138" />
                <circle
                  className="cycle-flow cycle-flow--a cycle-flow--gtm"
                  cx="210"
                  cy="210"
                  r="138"
                />
                <circle
                  className="cycle-flow cycle-flow--b cycle-flow--gtm"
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
                    filter="url(#gtm-bead-glow)"
                  />
                </g>
              </svg>

              <div className="cycle-center" aria-hidden="true">
                <strong>24/7</strong>
                <span className="mono">{agentsRunning} Agent competing</span>
              </div>

              {gtm.cycle.steps.map((step, idx) => {
                const pos =
                  idx === 0
                    ? 'cycle-node--top'
                    : idx === 1
                      ? 'cycle-node--right'
                      : 'cycle-node--left'
                const href =
                  idx === 0
                    ? '#thesis'
                    : idx === 1
                      ? '#b2c-tools'
                      : '#customer-success'
                return (
                  <a
                    key={step.index}
                    href={href}
                    className={`cycle-node ${pos}`}
                  >
                    <span className="cycle-pip" aria-hidden="true" />
                    <span className="cycle-node-index mono">{step.index}</span>
                    <span className="cycle-node-label">{step.title}</span>
                  </a>
                )
              })}
            </div>
          </aside>
        </div>
      </section>

      <div className="flow-thread" aria-hidden="true" />

      <section className="part" id="thesis" aria-label={gtm.thesis.label}>
        <div className="wrap">
          <div className="part-head part-head--center" data-reveal>
            <p className="part-label mono">{gtm.thesis.label}</p>
            <h2 className="part-title">{gtm.thesis.title}</h2>
          </div>

          <div className="gtm-grid--two" data-reveal>
            {gtm.thesis.items.map((item) => (
              <article className="topic-card" key={item.index}>
                <span className="mono test-index">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="flow-thread" aria-hidden="true" />

      <section className="part" id="b2c-tools" aria-label={gtm.b2c.label}>
        <div className="wrap">
          <div className="part-head part-head--center" data-reveal>
            <p className="part-label mono">{gtm.b2c.label}</p>
            <h2 className="part-title">{gtm.b2c.title}</h2>
          </div>

          <div className="topic-grid" data-reveal>
            {gtm.b2c.items.map((item) => (
              <article className="topic-card" key={item.index}>
                <span className="mono test-index">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="flow-thread" aria-hidden="true" />

      <section className="part" id="b2b-tools" aria-label={gtm.b2b.label}>
        <div className="wrap">
          <div className="part-head part-head--center" data-reveal>
            <p className="part-label mono">{gtm.b2b.label}</p>
            <h2 className="part-title">{gtm.b2b.title}</h2>
          </div>

          <div className="gtm-grid--two" data-reveal>
            {gtm.b2b.items.map((item) => (
              <article className="topic-card" key={item.index}>
                <span className="mono test-index">{item.index}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="flow-thread" aria-hidden="true" />

      <section
        className="part"
        id="customer-success"
        aria-label={gtm.customerSuccess.label}
      >
        <div className="wrap">
          <div className="part-head part-head--center" data-reveal>
            <p className="part-label mono">{gtm.customerSuccess.label}</p>
            <h2 className="part-title">{gtm.customerSuccess.title}</h2>
          </div>

          <article className="topic-card gtm-cs-card" data-reveal>
            <span className="mono test-index">
              {gtm.customerSuccess.item.index}
            </span>
            <h3>{gtm.customerSuccess.item.title}</h3>
            <p>{gtm.customerSuccess.item.body}</p>
          </article>
        </div>
      </section>
    </main>
  )
}
