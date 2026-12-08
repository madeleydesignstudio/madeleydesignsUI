"use client"

import { NumberTicker } from "@/registry/madeleydesigns/number-ticker/number-ticker"

const stats = [
  { label: "Projects shipped", value: 48 },
  { label: "Hours to first reply", value: 9 },
  { label: "Invoiced this year", value: 1240000, format: { style: "currency", currency: "GBP", notation: "compact" } as const },
]

export default function NumberTickerDemo() {
  return (
    <dl className="grid w-full max-w-[760px] border-y border-border md:grid-cols-3">
      {stats.map((stat, index) => (
        <div key={stat.label} className={index > 0 ? "border-border max-md:border-t md:border-l md:pl-8" : "md:pr-8"}>
          <dt className="pt-6 text-sm text-muted-foreground">{stat.label}</dt>
          <dd className="m-0 pb-6 text-[56px] leading-none font-bold tracking-[-0.04em]">
            <NumberTicker value={stat.value} format={stat.format} startOnView={false} />
          </dd>
        </div>
      ))}
    </dl>
  )
}
