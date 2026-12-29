import { LOCALES } from './locales.js'

const VALID_TOPICS = ['manifesto', 'spiritual', 'business-automation', 'investment']

export function registerWebMcpTools({ navigateTo, setLang, getLang }) {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return () => {}
  }

  const hasToolManager = typeof window.toolManager?.registerTool === 'function'
  const hasModelContext = typeof document.modelContext?.registerTool === 'function'
  if (!hasToolManager && !hasModelContext) {
    return () => {}
  }

  const controller = new AbortController()
  const { signal } = controller

  const tools = [
    {
      name: 'navigate_topic',
      title: 'Navigate to a Zen Labs page',
      description:
        'Open a Zen Labs section: manifesto, spiritual, business-automation, or investment.',
      inputSchema: {
        type: 'object',
        properties: {
          topic: {
            type: 'string',
            enum: VALID_TOPICS,
            description:
              'Target page slug (use "manifesto" for the homepage).',
          },
        },
        required: ['topic'],
      },
      outputSchema: {
        type: 'object',
        properties: {
          navigatedTo: { type: 'string' },
        },
      },
      annotations: {
        readOnlyHint: true,
      },
      execute: async ({ topic }) => {
        if (!VALID_TOPICS.includes(topic)) {
          throw new Error(`Invalid topic: ${topic}`)
        }
        navigateTo(topic === 'manifesto' ? null : topic)
        return { navigatedTo: topic === 'manifesto' ? '/' : `/${topic}/` }
      },
    },
    {
      name: 'switch_language',
      title: 'Switch Zen Labs language',
      description: 'Switch the Zen Labs site language between English (en) and Vietnamese (vi).',
      inputSchema: {
        type: 'object',
        properties: {
          lang: {
            type: 'string',
            enum: ['en', 'vi'],
            description: 'Language code: "en" or "vi".',
          },
        },
        required: ['lang'],
      },
      outputSchema: {
        type: 'object',
        properties: {
          lang: { type: 'string' },
        },
      },
      annotations: {
        readOnlyHint: true,
      },
      execute: async ({ lang }) => {
        if (lang !== 'en' && lang !== 'vi') {
          throw new Error(`Unsupported language: ${lang}`)
        }
        setLang(lang)
        return { lang }
      },
    },
    {
      name: 'get_spiritual_guidance',
      title: 'Get Zen Labs Spiritual & Health guidance',
      description:
        'Retrieve structured Zen Labs guidance on spiritual clarity, nervous-system and physical health, burnout recovery, practice matrix, and FAQs.',
      inputSchema: {
        type: 'object',
        properties: {
          lang: {
            type: 'string',
            enum: ['en', 'vi'],
            description: 'Optional language code ("en" or "vi"). Defaults to the active page language.',
          },
        },
      },
      outputSchema: {
        type: 'object',
        properties: {
          title: { type: 'string' },
          summary: { type: 'string' },
          pillars: { type: 'array' },
          practiceMatrix: { type: 'array' },
          faqs: { type: 'array' },
        },
      },
      annotations: {
        readOnlyHint: true,
      },
      execute: async ({ lang } = {}) => {
        const activeLang = lang === 'vi' || lang === 'en' ? lang : getLang()
        const spiritual = LOCALES[activeLang].topics.spiritual
        return {
          title: spiritual.title,
          summary: spiritual.directAnswer,
          pillars: spiritual.pillars,
          practiceMatrix: spiritual.matrixRows,
          faqs: spiritual.faqs,
        }
      },
    },
  ]

  for (const tool of tools) {
    try {
      if (hasToolManager) {
        Promise.resolve(
          window.toolManager.registerTool(
            {
              name: tool.name,
              naturalLanguageProperties: {
                title: tool.title,
                description: tool.description,
                inputSchema: tool.inputSchema,
                outputSchema: tool.outputSchema,
                annotations: tool.annotations,
              },
              execute: tool.execute,
            },
            { signal }
          )
        ).catch(() => {})
      } else if (hasModelContext) {
        Promise.resolve(
          document.modelContext.registerTool(
            {
              name: tool.name,
              title: tool.title,
              description: tool.description,
              inputSchema: tool.inputSchema,
              annotations: tool.annotations,
              execute: tool.execute,
            },
            { signal }
          )
        ).catch(() => {})
      }
    } catch {
      // Ignore registration errors in partial WebMCP implementations.
    }
  }

  return () => controller.abort()
}
