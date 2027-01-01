function withBase(path) {
  const base = import.meta.env.BASE_URL || '/'
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  const cleanPath = path.replace(/^\/+/, '')
  return `${cleanBase}${cleanPath}`
}

export default function AboutPage({ t }) {
  const { about } = t

  return (
    <main id="top" className="about-page">
      <section className="about-hero" aria-label={about.name}>
        <div className="wrap about-hero-grid">
          <div className="about-hero-copy" data-reveal>
            <p className="part-label mono">{about.eyebrow}</p>
            <h1 className="about-title">{about.name}</h1>
            <p className="about-lead">{about.bio}</p>
            <div className="about-links">
              {about.links.map((link) => {
                const isExternal = link.href.startsWith('http')
                return (
                  <a
                    key={link.label}
                    className={link.primary ? 'btn-primary' : 'btn-secondary'}
                    href={link.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                  >
                    {link.label}
                  </a>
                )
              })}
            </div>
          </div>

          <figure className="about-avatar-wrap" data-reveal>
            <img
              className="about-avatar-frame"
              src={withBase('about-avatar.jpg')}
              alt={about.avatarAlt}
            />
          </figure>
        </div>
      </section>

      <div className="flow-thread" aria-hidden="true" />

      <section
        className="part"
        id="highlights"
        aria-label={about.highlights.label}
      >
        <div className="wrap">
          <div className="part-head part-head--center" data-reveal>
            <p className="part-label mono">{about.highlights.label}</p>
            <h2 className="part-title">{about.highlights.title}</h2>
          </div>

          <div className="gtm-grid--two" data-reveal>
            {about.highlights.items.map((item) => (
              <article className="topic-card" key={item.index}>
                <span className="mono test-index">{item.index}</span>
                <h3>{item.metric}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="flow-thread" aria-hidden="true" />

      <section
        className="part"
        id="experience"
        aria-label={about.experience.label}
      >
        <div className="wrap">
          <div className="part-head part-head--center" data-reveal>
            <p className="part-label mono">{about.experience.label}</p>
          </div>

          <div className="about-timeline" data-reveal>
            {about.experience.roles.map((role) => (
              <article className="topic-card about-role" key={role.company}>
                <div className="about-role-head">
                  <span className="mono test-index">{role.period}</span>
                  <h3>
                    {role.role} — {role.company}
                  </h3>
                </div>
                <ul className="about-bullets">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                {Array.isArray(role.links) && role.links.length > 0 && (
                  <div className="about-role-links">
                    {role.links.map((link) => (
                      <a
                        key={link.href}
                        className="mono"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label} →
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
