import { LOCALES } from './locales.js'

const DEFAULT_SITE_URL = 'https://zen-labs.link'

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
  { key: 'manifesto', path: '/manifesto/', topicKey: 'manifesto' },
  { key: 'about', path: '/about/', topicKey: 'about' },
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
      description: t.gtm.hero.subtitle,
      keywords:
        'Zen Labs, GTM Arsenal, GTM Agent fleets, SEO AEO, Lead Generation, Auto-DM, Group Management',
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
              { '@type': 'Thing', name: 'Go-to-Market Agent fleets' },
              { '@type': 'Thing', name: 'B2C Sales Weapons: SEO/AEO, Multi-channel Marketing, Content Agent' },
              { '@type': 'Thing', name: 'B2B Sales Weapons: Lead Generation (1B+ profiles), Auto-DM' },
              { '@type': 'Thing', name: 'Customer Success: Group Management' },
            ],
          },
        ],
      },
    }
  }

  if (topicKey === 'manifesto') {
    const seo = t.seo?.manifesto || {
      title: `Zen Labs — ${t.nav.manifesto}`,
      description: t.hero.subtitle,
      keywords:
        'Zen Labs, money manifesto, money inflow, money outflow, mindful wealth',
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
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: t.nav.gtmArsenal,
                item: homeUrl,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: t.nav.manifesto,
                item: canonicalUrl,
              },
            ],
          },
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: seo.title,
            description: seo.description,
            inLanguage: safeLang,
            isPartOf: { '@id': websiteId },
          },
        ],
      },
    }
  }

  if (topicKey === 'about') {
    const seo = t.seo?.about || {
      title: `Zen Labs — ${t.nav.about}`,
      description: t.about.bio,
      keywords: 'Vinh The Nguyen, Zen Labs, GTM Engineer, Security Consultant',
    }
    return {
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      canonicalPath: path,
      canonicalUrl,
      ogType: 'profile',
      lang: safeLang,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          organizationSchema,
          websiteSchema,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: t.nav.gtmArsenal,
                item: homeUrl,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: t.nav.about,
                item: canonicalUrl,
              },
            ],
          },
          {
            '@type': 'ProfilePage',
            '@id': `${canonicalUrl}#profile`,
            url: canonicalUrl,
            name: seo.title,
            description: seo.description,
            inLanguage: safeLang,
            isPartOf: { '@id': websiteId },
            mainEntity: {
              '@type': 'Person',
              name: 'Vinh The Nguyen',
              jobTitle: 'GTM Engineer - Security Consultant',
              worksFor: { '@id': orgId },
              alumniOf: {
                '@type': 'CollegeOrUniversity',
                name: 'Hanoi University of Science and Technology',
              },
              image: getAbsoluteUrl('/about-avatar.jpg', siteUrl),
              sameAs: [
                'https://github.com/nghuyenthevinh2000',
                'https://x.com/TheVinhNguyen4',
                'https://www.linkedin.com/in/vinh-nguyen-047b97183/',
              ],
            },
          },
        ],
      },
    }
  }

  return getRouteMeta(null, safeLang, siteUrl)
}
