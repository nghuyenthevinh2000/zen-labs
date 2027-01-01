const VALID_TOPICS = ['gtm-arsenal', 'manifesto', 'about']

export function registerWebMcpTools({ navigateTo, setLang }) {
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
        'Open a Zen Labs section: gtm-arsenal, manifesto, or about.',
      inputSchema: {
        type: 'object',
        properties: {
          topic: {
            type: 'string',
            enum: VALID_TOPICS,
            description:
              'Target page slug (use "gtm-arsenal" for the homepage).',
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
        navigateTo(topic === 'gtm-arsenal' ? null : topic)
        return { navigatedTo: topic === 'gtm-arsenal' ? '/' : `/${topic}/` }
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
