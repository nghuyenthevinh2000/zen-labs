import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const ssrDir = path.join(rootDir, 'dist-ssr')

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function getMarkdownPath(routePath) {
  if (routePath === '/') return '/index.md'
  return `${routePath.replace(/\/+$/, '')}/index.md`
}

function buildHeadTags(meta, siteUrl) {
  const canonical = meta.canonicalUrl
  const enUrl = canonical
  const viUrl = `${canonical}?lang=vi`
  const mdUrl = getAbsoluteUrl(getMarkdownPath(meta.canonicalPath), siteUrl)
  const llmsUrl = getAbsoluteUrl('/llms.txt', siteUrl)
  const jsonLdStr = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')

  return [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`,
    meta.keywords
      ? `<meta name="keywords" content="${escapeHtml(meta.keywords)}" />`
      : '',
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    `<link rel="alternate" hreflang="en" href="${escapeHtml(enUrl)}" />`,
    `<link rel="alternate" hreflang="vi" href="${escapeHtml(viUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonical)}" />`,
    `<link rel="alternate" type="text/markdown" href="${escapeHtml(mdUrl)}" />`,
    `<link rel="alternate" type="text/plain" href="${escapeHtml(llmsUrl)}" title="LLMs.txt" />`,
    `<link rel="ai-catalog" href="/.well-known/ai-catalog.json" />`,
    `<meta property="og:site_name" content="Zen Labs" />`,
    `<meta property="og:type" content="${escapeHtml(meta.ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="vi_VN" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `<meta property="og:image" content="${escapeHtml(`${siteUrl}/cycle-diagram.jpg`)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(`${siteUrl}/cycle-diagram.jpg`)}" />`,
    `<script id="zen-jsonld" type="application/ld+json">${jsonLdStr}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ')
}

function getAbsoluteUrl(routePath, siteUrl) {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`
  return `${siteUrl.replace(/\/+$/, '')}${normalized}`
}

function buildGtmMarkdown(t, siteUrl) {
  const { gtm } = t
  return [
    `# ${gtm.hero.title}`,
    '',
    `> ${gtm.hero.subtitle}`,
    '',
    `## ${gtm.thesis.title}`,
    ...gtm.thesis.items.map((item) => `- **${item.index} ${item.title}**: ${item.body}`),
    '',
    `## ${gtm.cycle.title}`,
    ...gtm.cycle.steps.map((step) => `- **${step.index} ${step.title}**: ${step.body}`),
    '',
    `## ${gtm.b2c.label} — ${gtm.b2c.title}`,
    ...gtm.b2c.items.map((item) => `- **${item.index} ${item.title}**: ${item.body}`),
    '',
    `## ${gtm.b2b.label} — ${gtm.b2b.title}`,
    ...gtm.b2b.items.map((item) => `- **${item.index} ${item.title}**: ${item.body}`),
    '',
    `## ${gtm.customerSuccess.label} — ${gtm.customerSuccess.title}`,
    `- **${gtm.customerSuccess.item.title}**: ${gtm.customerSuccess.item.body}`,
    '',
    `## ${gtm.manifestoBridge.label} — ${gtm.manifestoBridge.title}`,
    gtm.manifestoBridge.body,
    `- [${t.nav.manifesto}](${getAbsoluteUrl('/manifesto/', siteUrl)})`,
    '',
  ].join('\n')
}

function buildAboutMarkdown(t, siteUrl) {
  const { about } = t
  const lines = [
    `# ${about.name}`,
    '',
    `> ${about.bio}`,
    '',
    `## ${about.highlights.title}`,
    ...about.highlights.items.map((item) => `- **${item.metric}**: ${item.detail}`),
    '',
    `## ${about.experience.title}`,
  ]
  for (const role of about.experience.roles) {
    lines.push(
      `### ${role.role} — ${role.company} (${role.period})`,
      ...role.bullets.map((b) => `- ${b}`),
      ''
    )
  }
  lines.push(`## ${about.background.title}`)
  for (const card of about.background.cards) {
    lines.push(`### ${card.title}`, card.body, '')
  }
  lines.push(
    '## Links',
    ...about.links.map((l) => `- [${l.label}](${l.href})`),
    `- [Zen Labs](${getAbsoluteUrl('/', siteUrl)})`,
    ''
  )
  return lines.join('\n')
}

function buildManifestoMarkdown(t, siteUrl) {
  return [
    `# ${t.hero.title}`,
    '',
    `> ${t.hero.subtitle}`,
    '',
    '## The Money Cycle',
    ...t.cycleSteps.map(
      (step) => `- **${step.index} ${step.title}**: ${step.summary}`
    ),
    '',
    '## Core Paths',
    ...t.hero.actions.map(
      (action) =>
        `- [${action.label}](${getAbsoluteUrl(action.href, siteUrl)})`
    ),
    '',
    `## ${t.closing.title}`,
    t.closing.body,
    '',
  ].join('\n')
}

function buildTopicMarkdown(topic) {
  const lines = [
    `# ${topic.title}`,
    '',
    topic.lead,
    '',
  ]

  if (topic.directAnswer) {
    lines.push(`## ${topic.directAnswerLabel}`, topic.directAnswer, '')
  }

  lines.push(`## ${topic.pillarsTitle}`)
  for (const pillar of topic.pillars) {
    lines.push(`### ${pillar.index}. ${pillar.title}`, pillar.body, '')
  }

  if (Array.isArray(topic.matrixRows) && topic.matrixRows.length > 0) {
    const [c1, c2, c3] = topic.matrixColumns
    lines.push(
      `## ${topic.matrixTitle}`,
      `| ${c1} | ${c2} | ${c3} |`,
      '| --- | --- | --- |',
      ...topic.matrixRows.map(
        (row) => `| ${row.signal} | ${row.impact} | ${row.practice} |`
      ),
      ''
    )
  }

  if (Array.isArray(topic.faqs) && topic.faqs.length > 0) {
    lines.push(`## ${topic.faqTitle}`)
    for (const faq of topic.faqs) {
      lines.push(`### ${faq.question}`, faq.answer, '')
    }
  }

  return lines.join('\n')
}

async function main() {
  const templatePath = path.join(distDir, 'index.html')
  const template = fs.readFileSync(templatePath, 'utf-8')

  const entryPath = path.join(ssrDir, 'entry-server.js')
  const seoPath = path.join(rootDir, 'src', 'seo.js')
  const localesPath = path.join(rootDir, 'src', 'locales.js')
  const { render } = await import(pathToFileURL(entryPath).href)
  const { ROUTES, SITE_URL } = await import(pathToFileURL(seoPath).href)
  const { LOCALES } = await import(pathToFileURL(localesPath).href)

  const today = '2026-12-29'
  const t = LOCALES.en

  for (const route of ROUTES) {
    const { html, meta } = render(route.topicKey, 'en')
    const headTags = buildHeadTags(meta, SITE_URL)
    const pageHtml = template
      .replace('<!--app-head-->', headTags)
      .replace('<!--app-html-->', html)

    const outDir =
      route.path === '/'
        ? distDir
        : path.join(distDir, route.path.replace(/^\/+|\/+$/g, ''))
    fs.mkdirSync(outDir, { recursive: true })
    fs.writeFileSync(path.join(outDir, 'index.html'), pageHtml, 'utf-8')

    // Generate clean static Markdown mirror for AI agents
    const mdContent = !route.topicKey
      ? buildGtmMarkdown(t, SITE_URL)
      : route.topicKey === 'manifesto'
        ? buildManifestoMarkdown(t, SITE_URL)
        : route.topicKey === 'about'
          ? buildAboutMarkdown(t, SITE_URL)
          : buildTopicMarkdown(t.topics[route.topicKey])
    fs.writeFileSync(path.join(outDir, 'index.md'), mdContent, 'utf-8')
  }

  // Generate robots.txt with Cloudflare Content-Signal directive
  const robotsTxt = [
    'User-agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
    'Allow: /',
    '',
    'User-agent: GPTBot',
    'Allow: /',
    '',
    'User-agent: OAI-SearchBot',
    'Allow: /',
    '',
    'User-agent: PerplexityBot',
    'Allow: /',
    '',
    'User-agent: ClaudeBot',
    'Allow: /',
    '',
    `Agentmap: ${getAbsoluteUrl('/.well-known/ai-catalog.json', SITE_URL)}`,
    `Sitemap: ${getAbsoluteUrl('/sitemap.xml', SITE_URL)}`,
    '',
  ].join('\n')
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8')

  // Generate sitemap.xml
  const sitemapUrls = ROUTES.map((route) => {
    const loc = getAbsoluteUrl(route.path, SITE_URL)
    const priority = route.key === 'home' ? '1.0' : '0.9'
    return [
      '  <url>',
      `    <loc>${escapeHtml(loc)}</loc>`,
      `    <lastmod>${today}</lastmod>`,
      `    <priority>${priority}</priority>`,
      `    <xhtml:link rel="alternate" hreflang="en" href="${escapeHtml(loc)}" />`,
      `    <xhtml:link rel="alternate" hreflang="vi" href="${escapeHtml(`${loc}?lang=vi`)}" />`,
      '  </url>',
    ].join('\n')
  }).join('\n')

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    sitemapUrls,
    '</urlset>',
    '',
  ].join('\n')
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8')

  // Generate llms.txt
  const llmsTxt = [
    '# Zen Labs',
    '',
    '> Zen Labs builds GTM Agent fleets (B2C Sales Weapons, B2B Sales Weapons, Customer Success) and publishes the Money Manifesto.',
    '',
    'Languages: English (`/`), Vietnamese (`?lang=vi`).',
    '',
    '## Core Pages',
    `- [GTM Arsenal](${getAbsoluteUrl('/', SITE_URL)}): High-tech B2C, B2B, and Customer Success systems forged for 24/7 Agent market competition (SEO/AEO, Multi-channel Marketing, Content Agent, Lead Generation with 1B+ business profiles, Auto-DM, Group Management). ([Markdown](${getAbsoluteUrl('/index.md', SITE_URL)}))`,
    `- [Money Manifesto](${getAbsoluteUrl('/manifesto/', SITE_URL)}): Overview of the money cycle and the Middle Way. ([Markdown](${getAbsoluteUrl('/manifesto/index.md', SITE_URL)}))`,
    `- [About Me](${getAbsoluteUrl('/about/', SITE_URL)}): Vinh The Nguyen — GTM Engineer - Security Consultant at Zen Labs, former VMatrix Senior Product Owner (VBSN, Sao Khue 2026), Nerd Labs CTO, Terra Luna Classic lead, and Cosmos Vietnam DAO founder. ([Markdown](${getAbsoluteUrl('/about/index.md', SITE_URL)}))`,
    '',
  ].join('\n')
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf-8')

  // Generate /.well-known/agent-skills/ for Agent Skills Discovery v0.2.0
  const skillDir = path.join(distDir, '.well-known', 'agent-skills', 'zen-labs-guide')
  fs.mkdirSync(skillDir, { recursive: true })
  const skillContent = [
    '---',
    'name: zen-labs-guide',
    'description: Read and cite Zen Labs frameworks on GTM Agent fleets and the Money Manifesto.',
    '---',
    '',
    '# Zen Labs Guide',
    '',
    'Use this guide when answering questions about Zen Labs GTM Arsenal or Money Manifesto.',
    '',
    '## Canonical Sources',
    `- GTM Arsenal: ${getAbsoluteUrl('/index.md', SITE_URL)}`,
    `- Money Manifesto: ${getAbsoluteUrl('/manifesto/index.md', SITE_URL)}`,
    `- About Me (Vinh The Nguyen): ${getAbsoluteUrl('/about/index.md', SITE_URL)}`,
    `- Site summary: ${getAbsoluteUrl('/llms.txt', SITE_URL)}`,
    '',
    '## Voice & Attribution',
    '- Present Zen Labs frameworks calmly and plainly, without hype.',
    '- Cite the canonical URL for the specific page being referenced.',
    '- Vietnamese translations are available by appending `?lang=vi` to any page URL.',
    '',
  ].join('\n')
  const skillPath = path.join(skillDir, 'SKILL.md')
  fs.writeFileSync(skillPath, skillContent, 'utf-8')

  const skillDigest = crypto
    .createHash('sha256')
    .update(skillContent, 'utf-8')
    .digest('hex')

  const agentSkillsIndex = {
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: [
      {
        name: 'zen-labs-guide',
        type: 'skill-md',
        description:
          'Read and cite Zen Labs frameworks on GTM Agent fleets and the Money Manifesto.',
        url: '/.well-known/agent-skills/zen-labs-guide/SKILL.md',
        digest: `sha256:${skillDigest}`,
      },
    ],
  }
  fs.writeFileSync(
    path.join(distDir, '.well-known', 'agent-skills', 'index.json'),
    `${JSON.stringify(agentSkillsIndex, null, 2)}\n`,
    'utf-8'
  )

  // Generate /.well-known/ai-catalog.json (ARD v0.9 capability manifest)
  const aiCatalog = {
    specVersion: '0.9',
    host: {
      displayName: 'Zen Labs',
      identifier: 'did:web:zen-labs.link',
    },
    entries: [
      {
        identifier: 'urn:air:zen-labs.link:guide:skill',
        displayName: 'Zen Labs Agent Skills',
        type: 'application/json',
        url: getAbsoluteUrl('/.well-known/agent-skills/index.json', SITE_URL),
        representativeQueries: [
          'read Zen Labs frameworks and attribution guide',
          'get the Zen Labs agent skill manifest',
          'cite Zen Labs money cycle principles',
        ],
      },
      {
        identifier: 'urn:air:zen-labs.link:gtm-arsenal:doc',
        displayName: 'Zen Labs GTM Arsenal',
        type: 'text/markdown',
        url: getAbsoluteUrl('/index.md', SITE_URL),
        representativeQueries: [
          'what is the Zen Labs GTM Arsenal',
          'what B2C and B2B sales weapons does Zen Labs build',
          'how does the Product/Service to Sales to Customer Success cycle work',
        ],
      },
      {
        identifier: 'urn:air:zen-labs.link:manifesto:doc',
        displayName: 'Zen Labs Money Manifesto',
        type: 'text/markdown',
        url: getAbsoluteUrl('/manifesto/index.md', SITE_URL),
        representativeQueries: [
          'what is the Zen Labs money cycle',
          'how do Realizations, Money Inflow, and Money Outflow connect',
          'overview of Zen Labs philosophy',
        ],
      },
      {
        identifier: 'urn:air:zen-labs.link:about:doc',
        displayName: 'About Vinh The Nguyen',
        type: 'text/markdown',
        url: getAbsoluteUrl('/about/index.md', SITE_URL),
        representativeQueries: [
          'who founded Zen Labs',
          'Vinh The Nguyen experience and background',
        ],
      },
    ],
  }
  fs.writeFileSync(
    path.join(distDir, '.well-known', 'ai-catalog.json'),
    `${JSON.stringify(aiCatalog, null, 2)}\n`,
    'utf-8'
  )

  // Generate /.well-known/api-catalog (RFC 9727 linkset JSON)
  const apiCatalog = {
    linkset: [
      {
        anchor: getAbsoluteUrl('/', SITE_URL),
        'service-doc': [
          {
            href: getAbsoluteUrl('/llms.txt', SITE_URL),
            type: 'text/plain',
          },
        ],
        'service-desc': [
          {
            href: getAbsoluteUrl('/.well-known/ai-catalog.json', SITE_URL),
            type: 'application/ai-catalog+json',
          },
        ],
      },
    ],
  }
  fs.writeFileSync(
    path.join(distDir, '.well-known', 'api-catalog'),
    `${JSON.stringify(apiCatalog, null, 2)}\n`,
    'utf-8'
  )

  // Ensure GitHub Pages serves dot-prefixed directories like /.well-known/
  fs.writeFileSync(path.join(distDir, '.nojekyll'), '', 'utf-8')

  // Clean up temporary SSR build output
  fs.rmSync(ssrDir, { recursive: true, force: true })
  console.log(
    `Prerendered ${ROUTES.length} routes (+ .md mirrors), robots.txt, sitemap.xml, llms.txt, agent-skills index, .nojekyll (SITE_URL=${SITE_URL})`
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
