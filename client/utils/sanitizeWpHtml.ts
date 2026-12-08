const CSS_PROP_RE =
  /(?:font-size|font-weight|font-family|color|background(?:-color)?|margin(?:-(?:top|bottom|left|right))?|padding(?:-(?:top|bottom|left|right))?|border(?:-(?:top|bottom|left|right|radius))?|line-height|display|width|max-width|flex|grid|box-shadow|text-decoration|word-break)\s*:/i

const CSS_SELECTOR_START_RE = /^(@[a-z-]+|[.#*a-z][a-z0-9_.\s,>+~:*()[\]#"=-]*)\s*\{/i

/**
 * Strips raw CSS rule blocks that WordPress wpautop wrapped in <p> tags
 * so they are never rendered as visible prose text.
 */
export function sanitizeWpHtml(html?: string | null): string {
  if (!html) return ''
  return html.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (full, inner: string) => {
    const plain = inner.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').trim()
    if (!plain) return ''
    if (CSS_SELECTOR_START_RE.test(plain) && /\}\s*$/.test(plain) && CSS_PROP_RE.test(plain)) {
      return ''
    }
    return full
  })
}
