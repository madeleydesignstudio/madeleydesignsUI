"use client"

import { Marquee } from "@/components/ui/marquee"
import { NumberTicker } from "@/components/ui/number-ticker"
import { SplitStatement } from "@/components/ui/split-statement"

const sectors = ["Structural engineers", "Architects", "Fabricators", "Surveyors", "Contractors", "Developers"]

/** An opening section: the claim, the proof, and who it is for. */
export function StudioHero() {
  return (
    <section aria-labelledby="hero-title" className="flex w-full flex-col bg-background">
      <div className="grid gap-10 p-6 md:p-12 xl:grid-cols-[1.6fr_1fr] xl:items-end">
        <div className="flex flex-col gap-6">
          <p className="m-0 font-mono text-xs text-muted-foreground">SOFTWARE STUDIO · LONDON</p>
          <SplitStatement
            id="hero-title"
            as="h1"
            onView={false}
            lines={["Software for the", "people who build", "the built world."]}
            className="text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.95] font-bold tracking-[-0.04em]"
          />
          <div className="flex flex-wrap gap-3">
            <a
              href="#"
              className="rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground no-underline hover:bg-primary-deep"
            >
              Get your software
            </a>
            <a href="#" className="rounded-md border border-border bg-card px-5 py-3 font-medium no-underline hover:border-foreground">
              See the work
            </a>
          </div>
        </div>
        <dl className="m-0 grid grid-cols-2 border-t border-border">
          {[
            { label: "Projects shipped", value: 48 },
            { label: "Days to a prototype", value: 10 },
          ].map((stat, index) => (
            <div key={stat.label} className={index ? "border-l border-border pl-6" : "pr-6"}>
              <dt className="pt-4 text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="m-0 text-6xl font-bold tracking-[-0.04em]">
                <NumberTicker value={stat.value} startOnView={false} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <Marquee label="Who we build for" duration={36}>
        {sectors.map((sector) => (
          <span key={sector} className="text-2xl font-bold tracking-[-0.02em] whitespace-nowrap">
            {sector}
          </span>
        ))}
      </Marquee>
    </section>
  )
}
