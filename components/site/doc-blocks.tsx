import Link from "next/link"
import { Fragment } from "react"

import { demos } from "@/components/demos"
import type { Block, Doc } from "@/lib/docs"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

import { CodeBlock } from "./code-block"
import { Preview } from "./preview"
import { FrameworkTabs, InstallTabs } from "./tabs"

/** Renders `code` and [links](/path) inside a line of text. */
export function Inline({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("`"))
          return (
            <code key={index} className="rounded-sm bg-card px-1 py-px font-mono text-[0.88em]">
              {part.slice(1, -1)}
            </code>
          )
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link) {
          const [, label, href] = link
          const className = "font-medium text-primary-text underline decoration-primary-text/40 underline-offset-4 hover:decoration-primary-text"
          return href.startsWith("/") && !href.match(/\.(md|txt|json)$/) ? (
            <Link key={index} href={href} className={className}>
              {label}
            </Link>
          ) : (
            <a key={index} href={href} className={className}>
              {label}
            </a>
          )
        }
        return <Fragment key={index}>{part}</Fragment>
      })}
    </>
  )
}

const h2 = "m-0 scroll-mt-24 text-[32px] leading-[1.1] font-bold tracking-[-0.02em]"

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className={cn(h2, "pt-6")}>
      {children}
    </h2>
  )
}

function BlockView({ doc, block, index, blocks }: { doc: Doc; block: Block; index: number; blocks: Block[] }) {
  switch (block.type) {
    case "h2":
      return <Heading id={block.id}>{block.text}</Heading>
    case "p":
      return (
        <p className="m-0 max-w-[68ch] text-[17px] leading-[1.65]">
          <Inline text={block.text} />
        </p>
      )
    case "note":
      return (
        <p className="m-0 border border-border bg-card px-6 py-5 text-base leading-normal">
          <Inline text={block.text} />
        </p>
      )
    case "list":
      return (
        <ul className="m-0 flex max-w-[68ch] list-none flex-col gap-3 p-0">
          {block.items.map((item) => (
            <li key={item} className="relative pl-5 text-[17px] leading-[1.6]">
              <span aria-hidden="true" className="absolute top-[0.6em] left-0 size-1.5 bg-primary" />
              <Inline text={item} />
            </li>
          ))}
        </ul>
      )
    case "code":
      return <CodeBlock sample={block.sample} />
    case "steps":
      return (
        <ol className="m-0 list-none p-0">
          {block.steps.map((step, stepIndex) => {
            const last = stepIndex === block.steps.length - 1
            return (
              <li
                key={step.title}
                id={`step-${stepIndex + 1}`}
                className={cn("flex scroll-mt-24 gap-5 border-t border-border py-8 md:gap-7", last && "border-b")}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-9 shrink-0 place-items-center border font-mono text-[15px]",
                    last ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"
                  )}
                >
                  {stepIndex + 1}
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-3">
                  <h2 className="m-0 text-[26px] leading-tight font-medium tracking-[-0.01em]">
                    <span className="sr-only">Step {stepIndex + 1}: </span>
                    {step.title}
                  </h2>
                  {step.text && (
                    <p className="m-0 text-base leading-[1.55]">
                      <Inline text={step.text} />
                    </p>
                  )}
                  {stepIndex === 0 && block.frameworks && <FrameworkTabs frameworks={block.frameworks} />}
                  {step.sample && <CodeBlock sample={step.sample} />}
                </div>
              </li>
            )
          })}
        </ol>
      )
    case "preview": {
      const demo = demos[doc.slug]
      if (!demo) return null
      return (
        <section id="preview" aria-label="Preview" className="scroll-mt-24">
          <Preview source={demo.source} file={`${doc.slug}-demo.tsx`}>
            <demo.Demo />
          </Preview>
        </section>
      )
    }
    case "install":
      return (
        <section aria-labelledby="install" className="flex flex-col gap-6">
          <Heading id="install">Install</Heading>
          <InstallTabs item={block.item} namespace={site.registryNamespace} />
        </section>
      )
    case "usage":
      return (
        <section aria-labelledby="usage" className="flex flex-col gap-6">
          <Heading id="usage">Usage</Heading>
          <CodeBlock sample={block.sample} tabs={[`${doc.slug}.tsx`]} />
        </section>
      )
    case "props": {
      const first = blocks.findIndex((item) => item.type === "props") === index
      return (
        <section aria-labelledby={first ? "props" : undefined} className="flex flex-col gap-4">
          {first && <Heading id="props">Props</Heading>}
          {block.component && (
            <h3 className="m-0 mt-2 font-mono text-base font-normal text-muted-foreground">{block.component}</h3>
          )}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-foreground/80">
                  {["Prop", "Type", "Default", "Description"].map((head) => (
                    <th key={head} scope="col" className="py-2.5 pr-4 text-[13px] font-normal text-muted-foreground">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.name} className="border-b border-border align-baseline">
                    <th scope="row" className="py-3.5 pr-4 font-mono text-sm font-normal text-primary-text">
                      {row.name}
                    </th>
                    <td className="py-3.5 pr-4 font-mono text-[13px]">{row.type}</td>
                    <td className="py-3.5 pr-4 font-mono text-[13px] text-muted-foreground">{row.default ?? ""}</td>
                    <td className="py-3.5 text-[15px] leading-normal">
                      <Inline text={row.description} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )
    }
    case "notes":
      return (
        <div className="mt-6 grid border-y border-border md:grid-cols-2">
          {(
            [
              ["accessibility", "Accessibility", block.accessibility],
              ["motion", "Motion", block.motion],
            ] as const
          ).map(([id, title, lines], column) => (
            <section
              key={id}
              aria-labelledby={id}
              className={cn("flex flex-col gap-4 py-8 md:pr-8", column === 1 && "border-border max-md:border-t md:border-l md:pl-8")}
            >
              <h2 id={id} className="m-0 scroll-mt-24 text-[26px] font-medium tracking-[-0.01em]">
                {title}
              </h2>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {lines.map((line) => (
                  <li key={line} className="relative pl-4 text-[15px] leading-normal">
                    <span aria-hidden="true" className="absolute top-[0.55em] left-0 size-1.5 bg-primary" />
                    <Inline text={line} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )
  }
}

export function DocBlocks({ doc }: { doc: Doc }) {
  return (
    <div className="flex flex-col gap-8">
      {doc.blocks.map((block, index) => (
        <BlockView key={index} doc={doc} block={block} index={index} blocks={doc.blocks} />
      ))}
    </div>
  )
}
