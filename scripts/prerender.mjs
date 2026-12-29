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

function buildHeadTags(meta, siteUrl) {
  const canonical = meta.canonicalUrl
  const enUrl = canonical
  const viUrl = `${canonical}?lang=vi`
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

async function main() {
  const templatePath = path.join(distDir, 'index.html')
  const template = fs.readFileSync(templatePath, 'utf-8')

  const entryPath = path.join(ssrDir, 'entry-server.js')
  const seoPath = path.join(rootDir, 'src', 'seo.js')
  const { render } = await import(pathToFileURL(entryPath).href)
  const { ROUTES, SITE_URL, getAbsoluteUrl } = await import(
    pathToFileURL(seoPath).href
  )

  const today = '2026-12-29'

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
  }

  // Generate robots.txt
  const robotsTxt = [
    'User-agent: *',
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
    `Sitemap: ${getAbsoluteUrl('/sitemap.xml', SITE_URL)}`,
    '',
  ].join('\n')
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8')

  // Generate sitemap.xml
  const sitemapUrls = ROUTES.map((route) => {
    const loc = getAbsoluteUrl(route.path, SITE_URL)
    const priority =
      route.key === 'home'
        ? '1.0'
        : route.key === 'spiritual'
          ? '0.9'
          : '0.8'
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
    '> Zen Labs explores a calm, plain-spoken money cycle—Realizations, Money Inflow, and Money Outflow—across three paths: Spiritual & Health, Business Automation, and Investment.',
    '',
    'Languages: English (`/`), Vietnamese (`?lang=vi`).',
    '',
    '## Core Pages',
    `- [Money Manifesto](${getAbsoluteUrl('/', SITE_URL)}): Overview of the money cycle and the Middle Way.`,
    `- [Spiritual & Health](${getAbsoluteUrl('/spiritual/', SITE_URL)}): Primary guide on nervous-system regulation, sleep, vitality, equanimity, burnout recovery, and clear financial decisions. Includes practice matrix and FAQ.`,
    `- [Business Automation](${getAbsoluteUrl('/business-automation/', SITE_URL)}): Repeatable workflows, thoughtful leverage, and clean feedback loops for sustainable money inflow.`,
    `- [Investment](${getAbsoluteUrl('/investment/', SITE_URL)}): Capital stewardship, reserves, long-horizon compounding, and disciplined rebalancing for resilient money outflow.`,
    '',
    '## Key Takeaways (Spiritual & Health)',
    '- Spiritual and physical health shape every financial decision before strategy begins.',
    '- Chronic scarcity stress, poor sleep, and burnout narrow judgment toward short-term reaction.',
    '- Grounded daily practices—consistent sleep, slow breathing before balance checks, 48-hour cooling rules on non-essential spending, and right livelihood—keep both health and capital sustainable.',
    '',
  ].join('\n')
  fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf-8')

  // Clean up temporary SSR build output
  fs.rmSync(ssrDir, { recursive: true, force: true })
  console.log(
    `Prerendered ${ROUTES.length} routes + robots.txt, sitemap.xml, llms.txt (SITE_URL=${SITE_URL})`
  )
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
