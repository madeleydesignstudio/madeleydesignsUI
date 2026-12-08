"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

const DEFAULT_CURRENCIES = ["gbp", "usd", "eur"] as const

// Eurozone members, by ISO 3166 region code.
const EURO_REGIONS = new Set([
  "AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV",
  "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES",
])

/**
 * Best guess at a visitor's currency from a country code, or from the
 * browser's languages when no country is given. Falls back to `fallback`.
 */
function currencyForCountry(country?: string | null, fallback = "gbp") {
  const code = country?.toUpperCase()
  if (!code) return fallback
  if (code === "GB" || code === "UK") return "gbp"
  if (code === "US") return "usd"
  if (EURO_REGIONS.has(code)) return "eur"
  return fallback
}

function regionFromBrowser() {
  if (typeof navigator === "undefined") return null
  for (const tag of navigator.languages ?? [navigator.language]) {
    try {
      const region = new Intl.Locale(tag).maximize().region
      if (region) return region
    } catch {
      // Ignore malformed language tags.
    }
  }
  return null
}

/**
 * Detects a currency once, on the client. Pass `endpoint` to ask your
 * server (it should return `{ country: "GB" }`); otherwise the browser's
 * language region is used. A choice the visitor made always wins.
 */
function useDetectedCurrency({
  endpoint,
  fallback = "gbp",
}: { endpoint?: string; fallback?: string } = {}) {
  const [currency, setCurrency] = React.useState<string>(fallback)
  const chosen = React.useRef(false)

  React.useEffect(() => {
    let cancelled = false
    const apply = (country?: string | null) => {
      if (!cancelled && !chosen.current) {
        setCurrency(currencyForCountry(country, fallback))
      }
    }
    if (endpoint) {
      fetch(endpoint)
        .then(
          (response) =>
            (response.ok ? response.json() : null) as Promise<{
              country?: string
            } | null>
        )
        .then((data) => apply(data?.country ?? regionFromBrowser()))
        .catch(() => apply(regionFromBrowser()))
    } else {
      apply(regionFromBrowser())
    }
    return () => {
      cancelled = true
    }
  }, [endpoint, fallback])

  const choose = React.useCallback((next: string) => {
    chosen.current = true
    setCurrency(next)
  }, [])

  return [currency, choose] as const
}

type CurrencySwitchProps = Omit<
  React.ComponentProps<"div">,
  "onChange" | "defaultValue"
> & {
  value: string
  onValueChange: (currency: string) => void
  currencies?: readonly string[]
  label?: string
}

function CurrencySwitch({
  value,
  onValueChange,
  currencies = DEFAULT_CURRENCIES,
  label = "Currency",
  className,
  ...props
}: CurrencySwitchProps) {
  const refs = React.useRef<(HTMLButtonElement | null)[]>([])

  const move = (from: number, delta: number) => {
    const next = (from + delta + currencies.length) % currencies.length
    onValueChange(currencies[next])
    refs.current[next]?.focus()
  }

  return (
    <div
      data-slot="currency-switch"
      role="radiogroup"
      aria-label={label}
      className={cn(
        "inline-flex w-fit overflow-hidden rounded-md border border-border",
        className
      )}
      {...props}
    >
      {currencies.map((currency, index) => {
        const checked = currency === value
        return (
          <button
            key={currency}
            ref={(node) => {
              refs.current[index] = node
            }}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => onValueChange(currency)}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault()
                move(index, 1)
              } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault()
                move(index, -1)
              }
            }}
            className={cn(
              "cursor-pointer px-2.5 py-1 font-mono text-xs uppercase transition-colors duration-150 focus-visible:-outline-offset-2",
              index > 0 && "border-l border-border",
              checked
                ? "bg-foreground text-background"
                : "text-foreground hover:bg-muted"
            )}
          >
            {currency}
          </button>
        )
      })}
    </div>
  )
}

export { CurrencySwitch, useDetectedCurrency, currencyForCountry }
export type { CurrencySwitchProps }
