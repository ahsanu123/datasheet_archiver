import type { Element, Root, Text } from 'hast'
import { fromHtmlIsomorphic } from 'hast-util-from-html-isomorphic'
import katex from 'katex'
import { visitParents } from 'unist-util-visit-parents'

/** The only node kinds this plugin ever produces/consumes while splicing. */
type HastNode = Text | Element

/** Matches `$$...$$` (display) or `$...$` (inline) LaTeX, capturing the expression body. */
const MATH_PATTERN = /\$\$([^$]+?)\$\$|\$([^$\n]+?)\$/g

/**
 * Matches bare LaTeX-style subscript/superscript tokens with no `$` delimiters
 * at all, e.g. `R_{thJA}` or `V_{OUT}`. Some AI-converted datasheet tables
 * (symbol columns) emit these undelimited, unlike the rest of the document
 * which wraps expressions in `$...$`. Only applied inside table cells (see
 * `allowBareLatex` below) to avoid misfiring on ordinary prose containing
 * underscores.
 */
const BARE_MATH_PATTERN = /\b[A-Za-z][A-Za-z0-9]*(?:[_^]\{[^{}]+\})+/g

/** Text inside these tags should never be treated as math (code samples, raw script/style). */
const SKIPPED_TAGS = new Set(['script', 'style', 'code', 'pre'])

/** Table cell tags: where bare (non-`$`-delimited) LaTeX tokens are also rendered. */
const TABLE_CELL_TAGS = new Set(['td', 'th'])

/**
 * Renders a single `$...$`/`$$...$$` expression to hast nodes via KaTeX,
 * falling back to the original literal text if KaTeX can't parse it.
 */
function renderExpression(expression: string, displayMode: boolean): HastNode[] {
  try {
    const html = katex.renderToString(expression.trim(), { throwOnError: false, displayMode })
    return fromHtmlIsomorphic(html, { fragment: true }).children as HastNode[]
  } catch {
    const literal = displayMode ? `$$${expression}$$` : `$${expression}$`
    return [{ type: 'text', value: literal }]
  }
}

/** Renders bare (non-`$`-delimited) LaTeX tokens found in a plain-text segment, e.g. inside a table cell. */
function renderBareMath(value: string): HastNode[] {
  BARE_MATH_PATTERN.lastIndex = 0
  let match: RegExpExecArray | null
  let lastIndex = 0
  const nodes: HastNode[] = []

  while ((match = BARE_MATH_PATTERN.exec(value))) {
    if (match.index > lastIndex) {
      nodes.push({ type: 'text', value: value.slice(lastIndex, match.index) })
    }
    nodes.push(...renderExpression(match[0], false))
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < value.length) {
    nodes.push({ type: 'text', value: value.slice(lastIndex) })
  }
  return nodes
}

/** Splits a text node's value on `$...$` math delimiters and bare LaTeX tokens, rendering each via KaTeX. */
function renderTextWithMath(value: string, allowBareLatex: boolean): HastNode[] {
  MATH_PATTERN.lastIndex = 0
  let match: RegExpExecArray | null
  let lastIndex = 0
  const nodes: HastNode[] = []

  while ((match = MATH_PATTERN.exec(value))) {
    if (match.index > lastIndex) {
      nodes.push(...renderPlainSegment(value.slice(lastIndex, match.index), allowBareLatex))
    }
    const displayMode = match[1] !== undefined
    nodes.push(...renderExpression(match[1] ?? match[2] ?? '', displayMode))
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < value.length) {
    nodes.push(...renderPlainSegment(value.slice(lastIndex), allowBareLatex))
  }
  return nodes
}

/** Renders a plain-text segment (between/outside `$...$` matches), applying bare-LaTeX rendering when allowed. */
function renderPlainSegment(value: string, allowBareLatex: boolean): HastNode[] {
  BARE_MATH_PATTERN.lastIndex = 0
  if (!allowBareLatex || !BARE_MATH_PATTERN.test(value)) return [{ type: 'text', value }]
  return renderBareMath(value)
}

/** Whether `renderTextWithMath` actually rendered any math (vs. just echoing the original text back). */
function hasRenderedMath(nodes: HastNode[], original: string): boolean {
  return !(nodes.length === 1 && nodes[0].type === 'text' && nodes[0].value === original)
}

/**
 * A rehype plugin that renders `$...$`/`$$...$$` LaTeX found in plain-text
 * nodes anywhere in the tree, including inside literal HTML (e.g. `<table>`
 * cells sourced from raw HTML). `remark-math` can't help here because it
 * only looks at markdown text, not text embedded in raw HTML blocks, which
 * is common in AI-converted-from-PDF datasheets.
 *
 * Must run *after* `rehype-raw`, so raw HTML has already been expanded into
 * real text nodes for this plugin to scan.
 */
export function rehypeRawHtmlMath() {
  return (tree: Root) => {
    // Collect matches first; mutating `parent.children` mid-traversal would
    // shift indices for not-yet-visited siblings.
    const replacements: { parent: Root | Element; index: number; nodes: HastNode[] }[] = []

    visitParents(tree, 'text', (node: Text, ancestors) => {
      const elementAncestors = ancestors.filter((ancestor): ancestor is Element => ancestor.type === 'element')
      if (elementAncestors.some((ancestor) => SKIPPED_TAGS.has(ancestor.tagName))) return

      const allowBareLatex = elementAncestors.some((ancestor) => TABLE_CELL_TAGS.has(ancestor.tagName))
      BARE_MATH_PATTERN.lastIndex = 0
      if (!node.value.includes('$') && !(allowBareLatex && BARE_MATH_PATTERN.test(node.value))) return

      const parent = ancestors.at(-1) as Root | Element | undefined
      if (!parent) return
      const index = (parent.children as HastNode[]).indexOf(node)
      if (index === -1) return

      const nodes = renderTextWithMath(node.value, allowBareLatex)
      if (hasRenderedMath(nodes, node.value)) replacements.push({ parent, index, nodes })
    })

    // Apply in reverse document order so earlier (smaller) indices within the
    // same parent stay valid after later splices change the array length.
    for (const { parent, index, nodes } of replacements.reverse()) {
      ;(parent.children as HastNode[]).splice(index, 1, ...nodes)
    }
  }
}
