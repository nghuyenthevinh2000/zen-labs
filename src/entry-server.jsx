import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { getRouteMeta } from './seo.js'

export function render(topicKey = null, lang = 'en') {
  const html = renderToString(
    <App initialTopic={topicKey} initialLang={lang} />
  )
  const meta = getRouteMeta(topicKey, lang)
  return { html, meta }
}
