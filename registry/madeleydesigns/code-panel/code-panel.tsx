import { createCssVariablesTheme, createHighlighterCore, type HighlighterCore } from "shiki/core"
import { createJavaScriptRegexEngine } from "shiki/engine/javascript"

import { CodePanelView, type HighlightedFile } from "./code-panel-view"

/** Languages bundled with the panel. Add more from @shikijs/langs. */
const LANGS = {
  tsx: () => import("@shikijs/langs/tsx"),
  ts: () => import("@shikijs/langs/typescript"),
  jsx: () => import("@shikijs/langs/jsx"),
  js: () => import("@shikijs/langs/javascript"),
  json: () => import("@shikijs/langs/json"),
  css: () => import("@shikijs/langs/css"),
  html: () => import("@shikijs/langs/html"),
  bash: () => import("@shikijs/langs/bash"),
  md: () => import("@shikijs/langs/markdown"),
  python: () => import("@shikijs/langs/python"),
  sql: () => import("@shikijs/langs/sql"),
} as const

type CodeLang = keyof typeof LANGS

type CodeFile = {
  /** Shown on the file tab. */
  name: string
  lang: CodeLang
  code: string
  /** 1-based line numbers to mark. */
  highlight?: number[]
}

// Colours come from CSS variables, so the panel follows your theme.
const theme = createCssVariablesTheme({ name: "mds", variablePrefix: "--shiki-", fontStyle: true })

let highlighter: Promise<HighlighterCore> | undefined
function getHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [theme],
    langs: Object.values(LANGS).map((load) => load()),
    // The JavaScript engine needs no WebAssembly, so it runs on Workers.
    engine: createJavaScriptRegexEngine(),
  })
  return highlighter
}

type CodePanelProps = {
  files: CodeFile[]
  lineNumbers?: boolean
  className?: string
}

/**
 * Forge-black code with file tabs, line marks and copy. Highlighting runs on
 * the server with Shiki, so no grammar reaches the browser.
 */
async function CodePanel({ files, lineNumbers = true, className }: CodePanelProps) {
  const shiki = await getHighlighter()
  const highlighted: HighlightedFile[] = files.map((file) => {
    const marks = new Set(file.highlight)
    return {
      name: file.name,
      code: file.code.trim(),
      html: shiki.codeToHtml(file.code.trim(), {
        lang: file.lang,
        theme: "mds",
        transformers: [
          {
            line(node, line) {
              if (marks.has(line)) this.addClassToHast(node, "marked")
            },
          },
        ],
      }),
    }
  })
  return <CodePanelView files={highlighted} lineNumbers={lineNumbers} className={className} />
}

export { CodePanel }
export type { CodeFile, CodeLang, CodePanelProps }
