// The markdown copy of a page. It has no imports, so a test can load it with plain Node.

const decode = (s: string) =>
  s
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;| /g, ' ')
    .replace(/&amp;/g, '&')

/** Removes every `aria-hidden="true"` element and its subtree (decorative marquee, icon ligatures). */
function dropHidden(html: string): string {
  const open = html.match(/<([a-z0-9]+) aria-hidden="true"/)
  if (!open || open.index === undefined) return html
  const tag = open[1]
  let depth = 0
  for (const m of html.slice(open.index).matchAll(new RegExp(`<${tag}\\b|</${tag}>`, 'g'))) {
    depth += m[0].startsWith('</') ? -1 : 1
    if (depth === 0) {
      const end = open.index + (m.index as number) + m[0].length
      return dropHidden(html.slice(0, open.index) + html.slice(end))
    }
  }
  return html
}

/** Converts the small HTML vocabulary our pages use (headings, paragraphs, lists, links) to markdown. */
export function toMarkdown(html: string, base: string): string {
  const inner = (s: string) =>
    s
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  const block: Record<string, (t: string) => string> = {
    h1: (t) => `# ${t}\n\n`,
    h2: (t) => `## ${t}\n\n`,
    h3: (t) => `### ${t}\n\n`,
    // A paragraph that starts with "- " stays a paragraph.
    p: (t) => `${t.replace(/^([-*+]) /, '\\$1 ')}\n\n`,
    li: (t) => `- ${t}\n`,
    dt: (t) => `- **${t}**: `,
    dd: (t) => t,
  }
  // Code keeps its line breaks and its indentation: each <pre> leaves the text and comes back fenced.
  const code: string[] = []
  const md = dropHidden(html)
    .replace(/<pre\b[^>]*>([\s\S]*?)<\/pre>/g, (_, body: string) => {
      code.push(decode(body.replace(/<[^>]+>/g, '')).trimEnd())
      return `\n\n\u0000${code.length - 1}\u0000\n\n`
    })
    .replace(
      /<a [^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g,
      (_, href, t) => `[${inner(t)}](${new URL(href, base)})`,
    )
    .replace(/<(h1|h2|h3|p|li|dt|dd)\b[^>]*>([\s\S]*?)<\/\1>/g, (_, tag, t) => block[tag](inner(t)))
    .replace(/<\/(ol|ul|dl|section|div)>/g, '\n\n')
    .replace(/<\/span>/g, '\n')
    .replace(/<[^>]+>/g, '')
  return (
    decode(md)
      .split('\n')
      .map((line) => line.trim())
      .join('\n')
      .replace(/\n{3,}/g, '\n\n')
      // A list stays tight: a block that ends inside a list item leaves no blank line before the next item.
      .replace(/^(- .*)\n\n(?=- )/gm, '$1\n')
      // The code comes back last, so no step above changes it.
      .replace(/\u0000(\d+)\u0000/g, (_, i) => `\`\`\`\n${code[Number(i)]}\n\`\`\``)
      .trim() + '\n'
  )
}
