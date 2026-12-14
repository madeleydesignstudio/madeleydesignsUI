import type { Metadata } from "next"
import Link from "next/link"

import { blockViews } from "@/components/blocks"
import { CopyButton } from "@/components/site/copy-button"
import { Footer } from "@/components/site/footer"
import { Preview } from "@/components/site/preview"
import { blockCategories, blockInstall, blocks } from "@/lib/blocks"
import { catalogue } from "@/lib/site"

export const metadata: Metadata = {
  title: "Blocks",
  description:
    "Whole sections built from madeleydesignsUI components: a board, a schedule, an enquiry, a programme, a beam check, pricing and a hero.",
}

const nameOf = (slug: string) => catalogue.find((entry) => entry.slug === slug)?.name ?? slug

export default function BlocksPage() {
  return (
    <div className="grid lg:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="hidden border-r border-border lg:block">
        <nav aria-label="Blocks" className="sticky top-header flex flex-col gap-6 px-6 py-10 text-[15px]">
          {blockCategories.map((category) => (
            <div key={category} className="flex flex-col">
              <p className="m-0 mb-2 text-[13px] text-muted-foreground">{category}</p>
              {blocks
                .filter((block) => block.category === category)
                .map((block) => (
                  <a
                    key={block.slug}
                    href={`#${block.slug}`}
                    className="border-l-2 border-transparent py-[5px] pl-3 no-underline hover:border-primary hover:bg-card"
                  >
                    {block.name}
                  </a>
                ))}
            </div>
          ))}
        </nav>
      </aside>

      <main className="min-w-0">
        <div className="flex flex-col gap-6 border-b border-border px-6 pt-14 pb-12 md:px-12 md:pt-20">
          <img src="/pixel/beam.png" alt="" width={96} height={75} className="pixelated" />
          <h1 className="m-0 text-[clamp(3rem,6vw,5.25rem)] leading-[0.95] font-bold tracking-[-0.035em]">Blocks.</h1>
          <p className="m-0 max-w-[46rem] text-lg leading-relaxed">
            Whole sections built from the components, ready to drop into a page. Each installs with its components in
            one command, and every line is yours to change.
          </p>
        </div>

        <div className="flex flex-col">
          {blocks.map((block) => {
            const view = blockViews[block.slug]
            const command = blockInstall(block.slug)
            return (
              <section
                key={block.slug}
                id={block.slug}
                aria-labelledby={`${block.slug}-title`}
                className="flex scroll-mt-header flex-col gap-6 border-b border-border px-6 py-12 md:px-12"
              >
                <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
                  <div className="flex flex-col gap-3">
                    <p className="m-0 text-[13px] text-muted-foreground">{block.category}</p>
                    <h2 id={`${block.slug}-title`} className="m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.02em]">
                      {block.name}
                    </h2>
                    <p className="m-0 max-w-[60ch] text-[17px] leading-relaxed">{block.description}</p>
                    <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
                      Built from
                      {block.uses.map((slug, index) => (
                        <span key={slug}>
                          <Link href={`/docs/${slug}`} className="text-primary-text underline-offset-4 hover:underline">
                            {nameOf(slug)}
                          </Link>
                          {index < block.uses.length - 1 ? "," : ""}
                        </span>
                      ))}
                      {block.libraries.length > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-xs">{block.libraries.join(", ")}</span>
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex w-full max-w-[480px] shrink-0 items-center gap-3 rounded-md bg-code py-2.5 pr-2.5 pl-4 font-mono text-[13px] text-code-foreground">
                    <span className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap scrollbar-none">
                      <span className="text-[#ecaf91] select-none">$ </span>
                      {command}
                    </span>
                    <CopyButton text={command} />
                  </div>
                </div>
                {view && (
                  <Preview bleed source={view.source} file={`${block.slug}.tsx`}>
                    <view.Block />
                  </Preview>
                )}
              </section>
            )
          })}
        </div>
        <Footer />
      </main>
    </div>
  )
}
