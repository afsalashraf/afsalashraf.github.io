import { aiSimplifiedGraphics } from './AiSimplifiedGraphics'

const registries: Record<string, () => JSX.Element>[] = [aiSimplifiedGraphics]

/** Resolve a markdown `<!-- graphic:id -->` placeholder to an animated figure */
export function DocGraphic({ id }: { id: string }) {
  for (const map of registries) {
    const Comp = map[id]
    if (Comp) return <Comp />
  }
  return null
}

export function splitMarkdownWithGraphics(markdown: string) {
  const parts: Array<{ type: 'md' | 'graphic'; value: string }> = []
  const re = /<!--\s*graphic:([\w-]+)\s*-->/g
  let last = 0
  let match: RegExpExecArray | null
  while ((match = re.exec(markdown))) {
    if (match.index > last) {
      parts.push({ type: 'md', value: markdown.slice(last, match.index) })
    }
    parts.push({ type: 'graphic', value: match[1] })
    last = match.index + match[0].length
  }
  if (last < markdown.length) parts.push({ type: 'md', value: markdown.slice(last) })
  return parts
}
