export interface MathSegment {
  type: 'text' | 'math'
  value: string
  displayMode: boolean
}

/** Matches `$$...$$` (display) or `$...$` (inline) LaTeX, capturing the expression body. */
const MATH_PATTERN = /\$\$([^$]+?)\$\$|\$([^$\n]+?)\$/g

/**
 * Splits plain text (not markdown/hast — e.g. a heading string pulled
 * straight out of markdown source for the TOC) into alternating text/math
 * segments, so callers can render each math segment with KaTeX while
 * leaving everything else untouched.
 */
export function splitMathSegments(text: string): MathSegment[] {
  MATH_PATTERN.lastIndex = 0
  const segments: MathSegment[] = []
  let match: RegExpExecArray | null
  let lastIndex = 0

  while ((match = MATH_PATTERN.exec(text))) {
    if (match.index > lastIndex) {
      segments.push({ type: 'text', value: text.slice(lastIndex, match.index), displayMode: false })
    }
    segments.push({ type: 'math', value: match[1] ?? match[2] ?? '', displayMode: match[1] !== undefined })
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < text.length) {
    segments.push({ type: 'text', value: text.slice(lastIndex), displayMode: false })
  }
  return segments
}
