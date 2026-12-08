"use client"

import {
  CurrencySwitch,
  useDetectedCurrency,
} from "@/registry/madeleydesigns/currency-switch/currency-switch"

const prices: Record<string, string> = {
  gbp: "£6,000",
  usd: "$7,500",
  eur: "€7,000",
}

export default function CurrencySwitchDemo() {
  const [currency, setCurrency] = useDetectedCurrency()

  return (
    <div className="flex w-full max-w-[420px] flex-col gap-6">
      <div className="flex items-center justify-between gap-6">
        <h3 className="m-0 text-2xl font-medium">Build</h3>
        <CurrencySwitch value={currency} onValueChange={setCurrency} />
      </div>
      <p className="m-0 flex items-baseline gap-2 border-t border-border pt-5">
        <span className="text-5xl leading-none font-bold tracking-[-0.03em]">
          from {prices[currency]}
        </span>
        <span className="text-muted-foreground">fixed price</span>
      </p>
    </div>
  )
}
