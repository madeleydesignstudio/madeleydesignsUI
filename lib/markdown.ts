import { docs, docSections, type Block, type Doc } from "@/lib/docs"
import { site } from "@/lib/site"
import { blocks } from "./blocks"

const absolute = (text: string) =>
  text.replace(/\]\((\/[^)]*)\)/g, (_, path: string) => `](${site.url}${path})`)

const fence = (lang: string, code: string) =>
  "```" + lang + "\n" + code.replace(/^\$ /gm, "") + "\n```"

function blockToMarkdown(doc: Doc, block: Block): string {
  switch (block.type) {
    case "h2":
      return `## ${block.text}`
    case "p":
      return absolute(block.text)
    case "note":
      return `> ${absolute(block.text)}`
    case "list":
      return block.items.map((item) => `- ${absolute(item)}`).join("\n")
    case "code":
      return fence(block.sample.lang, block.sample.code)
    case "steps": {
      const parts: string[] = []
      block.steps.forEach((step, index) => {
        parts.push(`### ${index + 1}. ${step.title}`)
        if (step.text) parts.push(absolute(step.text))
        if (index === 0 && block.frameworks)
          for (const framework of block.frameworks)
            parts.push(`${framework.name}:\n\n${fence(framework.sample.lang, framework.sample.code)}`)
        if (step.sample) parts.push(fence(step.sample.lang, step.sample.code))
      })
      return parts.join("\n\n")
    }
    case "preview":
      return `Live preview: ${site.url}/docs/${doc.slug}`
    case "install":
      return `## Install\n\n${fence("bash", `npx shadcn@latest add ${site.registryNamespace}/${block.item}`)}\n\nOr by URL: \`npx shadcn@latest add ${site.url}/r/${block.item}.json\``
    case "usage":
      return `## Usage\n\n${fence(block.sample.lang, block.sample.code)}`
    case "props": {
      const head = block.component ? `### ${block.component}\n\n` : ""
      const rows = block.rows
        .map(
          (row) =>
            `| \`${row.name}\` | \`${row.type.replace(/\|/g, "\\|")}\` | ${row.default ? `\`${row.default}\`` : ""} | ${row.description.replace(/\|/g, "\\|")} |`
        )
        .join("\n")
      return `${head}| Prop | Type | Default | Description |\n| --- | --- | --- | --- |\n${rows}`
    }
    case "notes":
      return `## Accessibility\n\n${block.accessibility.map((line) => `- ${line}`).join("\n")}\n\n## Motion\n\n${block.motion.map((line) => `- ${line}`).join("\n")}`
  }
}

export function docToMarkdown(doc: Doc) {
  const body: string[] = []
  let propsHeading = false
  for (const block of doc.blocks) {
    if (block.type === "props" && !propsHeading) {
      body.push("## Props")
      propsHeading = true
    }
    body.push(blockToMarkdown(doc, block))
  }
  const meta = [
    `Section: ${doc.section}`,
    doc.status ? `Status: ${doc.status}` : null,
    `Last updated: ${doc.updated}`,
    `Source: ${site.url}/docs/${doc.slug}`,
  ].filter(Boolean)
  return `# ${doc.title}\n\n${doc.description}\n\n${meta.join("  \n")}\n\n${body.join("\n\n")}\n`
}

export function llmsIndex() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Registry: ${site.url}/r/registry.json. Add the namespace to components.json: "${site.registryNamespace}": "${site.url}/r/{name}.json", then run \`npx shadcn@latest add ${site.registryNamespace}/<name>\`.`,
    "",
  ]
  for (const section of docSections) {
    lines.push(`## ${section}`, "")
    for (const doc of docs.filter((item) => item.section === section))
      lines.push(`- [${doc.title}](${site.url}/docs/${doc.slug}.md): ${doc.description}`)
    lines.push("")
  }
  lines.push("## Blocks", "")
  for (const block of blocks)
    lines.push(
      `- ${block.name} (\`${site.registryNamespace}/${block.slug}\`): ${block.description} Built from ${block.uses.join(", ")}. Preview: ${site.url}/blocks#${block.slug}`
    )
  lines.push("")
  lines.push("## Optional", "", `- [Everything in one file](${site.url}/llms-full.txt)`, "")
  return lines.join("\n")
}

export function llmsFull() {
  return docs.map(docToMarkdown).join("\n---\n\n")
}
