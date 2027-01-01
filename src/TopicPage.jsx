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

export default function TopicPage({ topicKey, t, onNavigate }) {
  const topic = t.topics[topicKey]
  const otherTopics = t.hero.actions.filter((item) => item.key !== topicKey)

  return (
    <main id="top" className="topic-page">
      <section className="topic-hero" aria-label={topic.title}>
        <div className="wrap">
          <p className="part-label mono topic-eyebrow" data-reveal>
            {topic.eyebrow}
          </p>
          <h1 className="topic-title" data-reveal>
            {topic.title}
          </h1>
          <p className="topic-lead" data-reveal>
            {topic.lead}
          </p>
          {topic.directAnswer && (
            <aside
              className="topic-answer"
              aria-label={topic.directAnswerLabel}
              data-reveal
            >
              <p className="mono topic-answer-label">
                {topic.directAnswerLabel}
              </p>
              <p className="topic-answer-body">{topic.directAnswer}</p>
            </aside>
          )}
        </div>
      </section>

      <div className="flow-thread" aria-hidden="true" />

      <section className="part topic-pillars" aria-label={topic.pillarsLabel}>
        <div className="wrap">
          <div className="part-head part-head--center" data-reveal>
            <p className="part-label mono">{topic.pillarsLabel}</p>
            <h2 className="part-title">{topic.pillarsTitle}</h2>
          </div>

          <div className="topic-grid" data-reveal>
            {topic.pillars.map((pillar) => (
              <article className="topic-card" key={pillar.index}>
                <span className="mono test-index">{pillar.index}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {Array.isArray(topic.matrixRows) && topic.matrixRows.length > 0 && (
        <>
          <div className="flow-thread" aria-hidden="true" />

          <section className="part topic-matrix" aria-label={topic.matrixLabel}>
            <div className="wrap">
              <div className="part-head part-head--center" data-reveal>
                <p className="part-label mono">{topic.matrixLabel}</p>
                <h2 className="part-title">{topic.matrixTitle}</h2>
              </div>

              <div className="topic-matrix-wrap" data-reveal>
                <table className="topic-table">
                  <thead>
                    <tr>
                      {topic.matrixColumns.map((col) => (
                        <th scope="col" key={col}>
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {topic.matrixRows.map((row) => (
                      <tr key={row.signal}>
                        <th scope="row" className="topic-table-signal">
                          {row.signal}
                        </th>
                        <td>{row.impact}</td>
                        <td>{row.practice}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </>
      )}

      {Array.isArray(topic.faqs) && topic.faqs.length > 0 && (
        <>
          <div className="flow-thread" aria-hidden="true" />

          <section className="part topic-faq" aria-label={topic.faqLabel}>
            <div className="wrap">
              <div className="part-head part-head--center" data-reveal>
                <p className="part-label mono">{topic.faqLabel}</p>
                <h2 className="part-title">{topic.faqTitle}</h2>
              </div>

              <div className="topic-faq-list" data-reveal>
                {topic.faqs.map((faq) => (
                  <article className="faq-item" key={faq.question}>
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      <div className="flow-thread" aria-hidden="true" />

      <section className="closing topic-next" aria-label={t.topicExploreLabel}>
        <div className="wrap" data-reveal>
          <p className="part-label mono">{t.topicExploreLabel}</p>
          <div className="topic-next-links">
            <a
              className="btn-secondary"
              href={withBase('/')}
              onClick={(e) => {
                if (!shouldHandleClientNav(e)) return
                e.preventDefault()
                onNavigate(null)
              }}
            >
              {t.nav.gtmArsenal}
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
              {t.nav.manifesto}
            </a>
            {otherTopics.map((item) => (
              <a
                key={item.key}
                className="btn-secondary"
                href={withBase(item.href)}
                onClick={(e) => {
                  if (!shouldHandleClientNav(e)) return
                  e.preventDefault()
                  onNavigate(item.key)
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
