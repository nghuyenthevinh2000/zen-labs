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

      <div className="flow-thread" aria-hidden="true" />

      <section className="closing topic-next" aria-label={t.topicExploreLabel}>
        <div className="wrap" data-reveal>
          <p className="part-label mono">{t.topicExploreLabel}</p>
          <div className="topic-next-links">
            <a
              className="btn-secondary"
              href="#/"
              onClick={(e) => {
                e.preventDefault()
                onNavigate(null)
              }}
            >
              {t.nav.manifesto}
            </a>
            {otherTopics.map((item) => (
              <a
                key={item.key}
                className="btn-secondary"
                href={item.href}
                onClick={(e) => {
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
