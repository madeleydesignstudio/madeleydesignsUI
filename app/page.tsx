import Link from "next/link"

import { CodeBlock } from "@/components/site/code-block"
import { ComponentCell } from "@/components/site/component-cell"
import { CopyButton } from "@/components/site/copy-button"
import { Footer } from "@/components/site/footer"
import { Arrow } from "@/components/site/icons"
import { catalogue, liveComponents, site } from "@/lib/site"
import { Pipeline, PipelineStep } from "@/registry/madeleydesigns/pipeline/pipeline"
import { ReceiptPanel, ReceiptRow, ReceiptRows, ReceiptTotal } from "@/registry/madeleydesigns/receipt-panel/receipt-panel"

const installCommand = `bunx shadcn@latest add ${site.registryNamespace}/pipeline`

const principles = [
  ["Our look, your tokens.", "Cream, rules and studio red by default. Every colour, radius and font is a CSS variable mapped to shadcn tokens, so one file rethemes it."],
  ["Motion with a job.", "Animation explains a change of state. Every component documents what it does with reduced motion, and does it."],
  ["Accessible first.", "Keyboard paths, focus states and ARIA are written down on every page, and tested before release."],
  ["Built on good libraries.", "Motion, dnd-kit, TanStack Table, Base UI and Shiki where they earn it; plain React and CSS where they do not. Each page says what it installs."],
]

function Window({ file, children }: { file: string; children: React.ReactNode }) {
  return (
    <div className="border border-border bg-background">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
        <span className="font-mono text-xs text-muted-foreground">{file}</span>
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-[7px] bg-rule" />
          <span className="size-[7px] bg-rule" />
          <span className="size-[7px] bg-primary" />
        </span>
      </div>
      <div className="px-6 py-6">{children}</div>
    </div>
  )
}

export default function Home() {
  const featured = ["kanban", "data-table", "code-panel", "number-ticker", "pixel-wipe", "pipeline"]
    .map((slug) => liveComponents.find((entry) => entry.slug === slug))
    .filter((entry) => entry !== undefined)

  return (
    <>
      <main>
        {/* Hero */}
        <section className="grid border-b border-border lg:min-h-[calc(100svh-var(--header)-0.5rem)] lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="flex flex-col justify-center gap-7 px-6 py-16 md:px-[60px] md:py-24">
            <h1 className="m-0 max-w-[13ch] text-[clamp(3rem,6.4vw,5.6rem)] leading-[0.95] font-bold tracking-[-0.035em]">
              Components for software that does real work.
            </h1>
            <p className="m-0 max-w-[40rem] text-lg leading-[1.65] md:text-[19px]">
              Open-source React components from madeleydesignstudio. Ruled, accessible and quiet in motion, in our
              design system or yours. Install with the shadcn CLI and own the code.
            </p>
            <div className="flex w-full max-w-[560px] items-center gap-3 rounded-md bg-code py-3 pr-3 pl-4 font-mono text-[13px] text-code-foreground md:text-sm">
              <span className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">
                <span className="text-[#ecaf91] select-none">$ </span>
                {installCommand}
              </span>
              <CopyButton text={installCommand} />
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/components"
                className="flex items-center gap-3 rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground no-underline transition-colors duration-150 [--ring:var(--primary-foreground)] hover:bg-primary-deep"
              >
                Browse components <Arrow />
              </Link>
              <Link
                href="/docs/installation"
                className="flex items-center gap-3 rounded-md border border-border bg-card px-5 py-3 font-medium no-underline transition-colors duration-150 hover:border-foreground"
              >
                Read the docs <Arrow />
              </Link>
            </div>
            <p className="m-0 text-sm text-muted-foreground">React 19 and Tailwind v4. MIT licensed.</p>
          </div>
          <div className="flex flex-col justify-center gap-6 border-border bg-card px-6 py-14 max-lg:border-t md:px-12 lg:border-l">
            <img src="/pixel/ruler.png" alt="" width={116} height={90} className="pixelated" />
            <Window file="pipeline.tsx">
              <Pipeline current="build" className="[&_h3]:text-xl">
                <PipelineStep id="shape" title="Shape" duration="2 weeks" />
                <PipelineStep id="build" title="Build" duration="3–16 weeks" />
                <PipelineStep id="support" title="Support" duration="monthly" />
              </Pipeline>
            </Window>
            <Window file="receipt-panel.tsx">
              <ReceiptPanel className="bg-transparent p-0 md:p-0">
                <ReceiptRows>
                  <ReceiptRow label="Building" value="Custom software" />
                  <ReceiptRow label="Based in" value="United Kingdom" />
                </ReceiptRows>
                <ReceiptTotal label="Rough estimate" value="£20k–£40k" />
              </ReceiptPanel>
            </Window>
          </div>
        </section>

        {/* Start here */}
        <section aria-labelledby="featured" className="flex flex-col gap-12 px-6 py-20 md:px-[60px] md:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="featured" className="m-0 text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] font-bold tracking-[-0.025em]">
              Start here.
            </h2>
            <div className="flex max-w-[520px] flex-col gap-3 md:items-end md:text-right">
              <p className="m-0 text-lg leading-relaxed md:text-left">
                Each one does a job on our own site or in software we ship. Preview it, read how it behaves without
                motion, then install it.
              </p>
              <Link
                href="/components"
                className="flex items-center gap-3 font-medium text-primary-text no-underline underline-offset-4 hover:underline"
              >
                All {catalogue.length} components <Arrow />
              </Link>
            </div>
          </div>
          <div className="grid border-t border-l border-border md:grid-cols-2 xl:grid-cols-3">
            {featured.map((entry) => (
              <ComponentCell key={entry.slug} entry={entry} className="border-r border-b" />
            ))}
          </div>
        </section>

        {/* Principles */}
        <section aria-labelledby="principles" className="flex flex-col gap-12 border-t border-border bg-card px-6 py-20 md:px-[60px] md:py-28">
          <h2 id="principles" className="m-0 text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] font-bold tracking-[-0.025em]">
            How we build them.
          </h2>
          <ul className="m-0 grid list-none border-t border-border p-0 md:grid-cols-2 xl:grid-cols-4">
            {principles.map(([title, text]) => (
              <li
                key={title}
                className="flex flex-col gap-3 border-b border-border py-7 md:pr-8 md:even:border-l md:even:pl-8 xl:border-b-0 xl:border-l xl:pl-8 xl:first:border-l-0 xl:first:pl-0"
              >
                <h3 className="m-0 text-2xl leading-tight font-medium">{title}</h3>
                <p className="m-0 text-[15px] leading-normal">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Agents */}
        <section
          aria-labelledby="agents"
          className="grid gap-12 bg-code px-6 py-20 text-code-foreground md:px-[60px] md:py-28 lg:grid-cols-2 lg:items-center"
        >
          <div className="flex flex-col gap-5">
            <h2 id="agents" className="m-0 text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] font-bold tracking-[-0.025em]">
              Ready for your agents.
            </h2>
            <p className="m-0 max-w-[36rem] text-lg leading-relaxed">
              Every component is a shadcn registry item. Every page is also Markdown. Point Claude, Cursor or Codex at
              llms.txt and it can find, install and adapt a component without guessing.
            </p>
            <Link
              href="/docs/agents"
              className="flex w-fit items-center gap-3 font-medium text-[#ecaf91] no-underline underline-offset-4 [--ring:var(--code-foreground)] hover:underline"
            >
              How agents use it <Arrow />
            </Link>
          </div>
          <div className="flex flex-col gap-3 font-mono text-sm">
            <p className="m-0 flex gap-5 text-xs text-[#ecaf91]">
              <span>registry</span>
              <span className="text-code-foreground/60">llms.txt</span>
              <span className="text-code-foreground/60">markdown</span>
            </p>
            {["/r/registry.json", "/r/pipeline.json", "/llms.txt", "/docs/pipeline.md"].map((path) => (
              <a
                key={path}
                href={path}
                className="flex gap-4 no-underline [--ring:var(--code-foreground)] hover:text-[#ecaf91]"
              >
                <span className="text-[#ecaf91]">GET</span>
                {path}
              </a>
            ))}
            <CodeBlock
              className="mt-5 border border-code-foreground/12 bg-transparent"
              sample={{ file: "terminal", lang: "bash", code: `$ ${installCommand}` }}
            />
          </div>
        </section>

        {/* Sign-off */}
        <section aria-labelledby="signoff" className="p-4 md:p-6">
          <div className="flex flex-col gap-14 overflow-hidden bg-primary px-6 pt-10 pb-6 text-primary-foreground [--ring:var(--primary-foreground)] md:px-10 md:pt-14 md:pb-8">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div className="flex flex-col gap-4">
                <h2 id="signoff" className="m-0 text-[clamp(2rem,3.5vw,3rem)] leading-[1.1] font-bold tracking-[-0.025em]">
                  Need the whole thing built?
                </h2>
                <p className="m-0 max-w-[30rem] text-[17px] leading-relaxed">
                  madeleydesignsUI is the kit we build with. We also build the software around it.
                </p>
              </div>
              <a
                href={site.getYourSoftware}
                className="flex w-fit items-center gap-3 rounded-md bg-primary-foreground px-5 py-3 font-medium text-[#ba0000] no-underline transition-colors duration-150 [--ring:var(--primary-foreground)] hover:bg-[#fde9c1]"
              >
                Get your software <Arrow />
              </a>
            </div>
            <p
              aria-hidden="true"
              className="m-0 text-[clamp(2.5rem,11.6vw,12.5rem)] leading-[0.9] font-bold tracking-[-0.045em] whitespace-nowrap"
            >
              madeleydesignsUI.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
