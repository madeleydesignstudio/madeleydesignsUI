"use client"

import { CurrencySwitch, useDetectedCurrency } from "@/components/ui/currency-switch"
import { NumberTicker } from "@/components/ui/number-ticker"
import { SplitStatement } from "@/components/ui/split-statement"

type Currency = "gbp" | "usd" | "eur"

const tiers: {
  name: string
  when: string
  from: Record<Currency, number>
  unit: string
  points: string[]
  featured?: boolean
}[] = [
  {
    name: "Shape",
    when: "2 weeks",
    from: { gbp: 6000, usd: 7500, eur: 7000 },
    unit: "fixed",
    points: ["Workshops with the people who do the work", "A clickable prototype", "A fixed price for the build"],
  },
  {
    name: "Build",
    when: "3–16 weeks",
    from: { gbp: 20000, usd: 25000, eur: 23500 },
    unit: "from",
    points: ["Working software every fortnight", "Paid in milestones as it lands", "Your code from day one"],
    featured: true,
  },
  {
    name: "Support",
    when: "monthly",
    from: { gbp: 800, usd: 1000, eur: 950 },
    unit: "a month",
    points: ["Hosting, backups and monitoring", "Fixes within a working day", "Small improvements each month"],
  },
]

/** Three ways to work together, priced in the visitor's currency. */
export function Pricing() {
  const [currency, choose] = useDetectedCurrency()
  const code = (currency as Currency) in tiers[0].from ? (currency as Currency) : "gbp"

  return (
    <section aria-labelledby="pricing-title" className="flex w-full flex-col gap-10 bg-background p-6 md:p-12">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SplitStatement
          id="pricing-title"
          lines={["Priced before", "we start."]}
          className="text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.95] font-bold tracking-[-0.035em]"
        />
        <CurrencySwitch value={code} onValueChange={choose} />
      </div>
      <ol className="m-0 grid list-none border-t border-l border-border p-0 md:grid-cols-3">
        {tiers.map((tier) => (
          <li
            key={tier.name}
            className={
              tier.featured
                ? "flex flex-col gap-6 border-r border-b border-border bg-strong p-7 text-strong-foreground"
                : "flex flex-col gap-6 border-r border-b border-border bg-card p-7"
            }
          >
            <div className="flex items-baseline justify-between">
              <h3 className="m-0 text-2xl font-bold">{tier.name}</h3>
              <span className="font-mono text-xs opacity-70">{tier.when}</span>
            </div>
            <p className="m-0 flex items-baseline gap-2">
              <span className="text-5xl font-bold tracking-[-0.04em]">
                <NumberTicker
                  key={code}
                  value={tier.from[code]}
                  from={tier.from[code] * 0.8}
                  duration={0.6}
                  format={{ style: "currency", currency: code.toUpperCase(), currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 }}
                />
              </span>
              <span className="text-sm opacity-70">{tier.unit}</span>
            </p>
            <ul className="m-0 flex list-none flex-col gap-2.5 border-t border-current/15 p-0 pt-5">
              {tier.points.map((point) => (
                <li key={point} className="relative pl-4 text-[15px] leading-snug">
                  <span aria-hidden="true" className="absolute top-[0.5em] left-0 size-1.5 bg-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  )
}
