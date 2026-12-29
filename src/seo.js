import { LOCALES } from './locales.js'

const DEFAULT_SITE_URL = 'https://nghuyenthevinh2000.github.io/zen-labs'

function resolveSiteUrl() {
  if (typeof process !== 'undefined' && process.env && process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/+$/, '')
  }
  if (
    typeof import.meta !== 'undefined' &&
    import.meta.env &&
    import.meta.env.VITE_SITE_URL
  ) {
    return String(import.meta.env.VITE_SITE_URL).replace(/\/+$/, '')
  }
  return DEFAULT_SITE_URL
}

export const SITE_URL = resolveSiteUrl()

export const ROUTES = [
  { key: 'home', path: '/', topicKey: null },
  { key: 'spiritual', path: '/spiritual/', topicKey: 'spiritual' },
  {
    key: 'business-automation',
    path: '/business-automation/',
    topicKey: 'business-automation',
  },
  { key: 'investment', path: '/investment/', topicKey: 'investment' },
]

export function getRoutePath(topicKey) {
  if (!topicKey) return '/'
  return `/${topicKey}/`
}

export function getAbsoluteUrl(path, siteUrl = SITE_URL) {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${siteUrl.replace(/\/+$/, '')}${normalized}`
}

export function getRouteMeta(topicKey, lang = 'en', siteUrl = SITE_URL) {
  const safeLang = lang === 'vi' ? 'vi' : 'en'
  const t = LOCALES[safeLang]
  const path = getRoutePath(topicKey)
  const canonicalUrl = getAbsoluteUrl(path, siteUrl)
  const homeUrl = getAbsoluteUrl('/', siteUrl)
  const orgId = `${homeUrl}#organization`
  const websiteId = `${homeUrl}#website`

  const organizationSchema = {
    '@type': 'Organization',
    '@id': orgId,
    name: 'Zen Labs',
    url: homeUrl,
    description:
      safeLang === 'vi'
        ? 'Zen Labs kết nối Tâm Linh & Sức Khỏe, Tự Động Hóa Doanh Nghiệp và Đầu Tư quanh vòng tuần hoàn tỉnh thức của tiền.'
        : 'Zen Labs connects Spiritual & Health clarity, Business Automation, and Investment around a calm money cycle.',
  }

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: 'Zen Labs',
    url: homeUrl,
    inLanguage: ['en', 'vi'],
    publisher: { '@id': orgId },
  }

  if (!topicKey) {
    const seo = t.seo?.home || {
      title: t.pageTitle,
      description: t.hero.subtitle,
      keywords:
        'Zen Labs, money manifesto, money inflow, money outflow, mindful wealth, spiritual health',
    }
    return {
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      canonicalPath: path,
      canonicalUrl,
      ogType: 'website',
      lang: safeLang,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationSchema,
          websiteSchema,
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: seo.title,
            description: seo.description,
            inLanguage: safeLang,
            isPartOf: { '@id': websiteId },
            about: [
              { '@type': 'Thing', name: 'Spiritual and physical health' },
              { '@type': 'Thing', name: 'Business automation' },
              { '@type': 'Thing', name: 'Long-term investment' },
            ],
          },
        ],
      },
    }
  }

  const topic = t.topics[topicKey]
  const seo = topic.seo || {
    title: `Zen Labs — ${topic.eyebrow}`,
    description: topic.lead,
    keywords: topic.title,
  }

  const breadcrumbSchema = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: t.nav.manifesto,
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: t.hero.actions.find((a) => a.key === topicKey)?.label || topic.title,
        item: canonicalUrl,
      },
    ],
  }

  const graph = [organizationSchema, websiteSchema, breadcrumbSchema]

  if (topicKey === 'spiritual') {
    graph.push({
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      headline: topic.title,
      description: seo.description,
      inLanguage: safeLang,
      mainEntityOfPage: canonicalUrl,
      datePublished: '2026-12-29',
      dateModified: '2026-12-29',
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      about: [
        { '@type': 'Thing', name: 'Spiritual health' },
        { '@type': 'Thing', name: 'Mental clarity' },
        { '@type': 'Thing', name: 'Nervous system regulation' },
        { '@type': 'Thing', name: 'Mindful wealth' },
        { '@type': 'Thing', name: 'Burnout recovery' },
      ],
    })

    if (Array.isArray(topic.faqs) && topic.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        mainEntity: topic.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      })
    }
  } else {
    graph.push({
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      inLanguage: safeLang,
      isPartOf: { '@id': websiteId },
    })
  }

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    canonicalPath: path,
    canonicalUrl,
    ogType: topicKey === 'spiritual' ? 'article' : 'website',
    lang: safeLang,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
  }
}
