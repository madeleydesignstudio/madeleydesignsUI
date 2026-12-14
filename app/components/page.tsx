import type { Metadata } from "next"

import { CatalogueGrid } from "@/components/site/catalogue-grid"
import { Footer } from "@/components/site/footer"
import { catalogue, categories, liveComponents } from "@/lib/site"

export const metadata: Metadata = {
  title: "Components",
  description: "Every madeleydesignsUI component, sorted by the job it does.",
}

export default function ComponentsPage() {
  const upcoming = catalogue.filter((entry) => !entry.live)
  return (
    <>
      <main className="flex flex-col gap-14 px-6 pt-16 pb-24 md:px-[60px] md:pt-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex flex-col gap-6">
            <img src="/pixel/blueprint.png" alt="" width={64} height={90} className="pixelated" />
            <h1 className="m-0 text-[clamp(3rem,6vw,5.25rem)] leading-[0.95] font-bold tracking-[-0.035em]">
              Components.
            </h1>
          </div>
          <p className="m-0 max-w-[30rem] text-lg leading-relaxed">
            {upcoming.length > 0
              ? `${liveComponents.length} ready to install, ${upcoming.length} more in the works. `
              : `${liveComponents.length} ready to install. `}
            Sorted by the job they do.
          </p>
        </div>

        <CatalogueGrid entries={liveComponents} categories={categories} />

        {upcoming.length > 0 && <section id="next" aria-labelledby="next-title" className="flex scroll-mt-24 flex-col gap-8">
          <div className="flex items-baseline justify-between border-b border-foreground/80 pb-4">
            <h2 id="next-title" className="m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.02em]">
              Coming next.
            </h2>
            <span className="font-mono text-sm text-muted-foreground">{upcoming.length}</span>
          </div>
          <div className="grid gap-x-12 md:grid-cols-3">
            {categories.map((category) => (
              <div key={category} className="flex flex-col">
                <h3 className="m-0 pb-2 text-sm font-normal text-muted-foreground">{category}</h3>
                <ul className="m-0 list-none p-0">
                  {upcoming
                    .filter((entry) => entry.category === category)
                    .map((entry) => (
                      <li key={entry.slug} className="flex flex-col gap-0.5 border-t border-border py-3.5">
                        <span className="text-lg font-medium">{entry.name}</span>
                        <span className="text-sm text-muted-foreground">{entry.description}</span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>}
      </main>
      <Footer />
    </>
  )
}
