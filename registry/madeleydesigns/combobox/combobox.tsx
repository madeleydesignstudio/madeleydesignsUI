"use client"

import { Combobox as Base } from "@base-ui/react/combobox"
import * as React from "react"

import { cn } from "@/lib/utils"

type ComboboxOption = {
  value: string
  label: string
  /** A short mono note on the right, such as a code or a count. */
  hint?: string
  disabled?: boolean
}

type ComboboxProps = {
  options: ComboboxOption[]
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string | null) => void
  /** Visible label above the input. */
  label: string
  placeholder?: string
  /** Shown when nothing matches what was typed. */
  emptyText?: string
  disabled?: boolean
  name?: string
  className?: string
}

/**
 * A searchable select on Base UI: type to filter, arrows to move, Enter to
 * pick. Values in and out are plain strings.
 */
function Combobox({
  options,
  value,
  defaultValue,
  onValueChange,
  label,
  placeholder = "Search",
  emptyText = "Nothing matches.",
  disabled,
  name,
  className,
}: ComboboxProps) {
  const find = (key: string | null | undefined) => options.find((option) => option.value === key) ?? null
  const controlled = value !== undefined
  const inputId = React.useId()

  return (
    <Base.Root
      items={options}
      value={controlled ? find(value) : undefined}
      defaultValue={controlled ? undefined : find(defaultValue)}
      onValueChange={(next) => onValueChange?.(next?.value ?? null)}
      itemToStringLabel={(option) => option.label}
      itemToStringValue={(option) => option.value}
      isItemEqualToValue={(a, b) => a.value === b.value}
      disabled={disabled}
      name={name}
    >
      <div data-slot="combobox" className={cn("flex w-full flex-col gap-1.5", className)}>
        <label htmlFor={inputId} className="text-sm text-muted-foreground">
          {label}
        </label>
        <Base.InputGroup className="flex items-stretch rounded-md border border-border bg-background transition-colors duration-150 focus-within:border-foreground data-disabled:opacity-50">
          <Base.Input
            id={inputId}
            placeholder={placeholder}
            className="h-10 min-w-0 flex-1 bg-transparent px-3 text-[15px] outline-none placeholder:text-muted-foreground"
          />
          <Base.Clear
            aria-label="Clear"
            className="grid w-8 cursor-pointer place-items-center text-muted-foreground hover:text-foreground"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none">
              <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </Base.Clear>
          <Base.Trigger
            aria-label="Show options"
            className="grid w-9 cursor-pointer place-items-center border-l border-border text-muted-foreground hover:text-foreground"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5 transition-transform duration-150 in-data-popup-open:rotate-180" fill="none">
              <path d="M3.5 6L8 10.5L12.5 6" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </Base.Trigger>
        </Base.InputGroup>
      </div>
      <Base.Portal>
        <Base.Positioner sideOffset={6} className="z-50 outline-none">
          <Base.Popup
            className={cn(
              "max-h-[min(var(--available-height),20rem)] w-[var(--anchor-width)] overflow-y-auto rounded-md border border-foreground/80 bg-popover py-1 text-popover-foreground dark:border-foreground/25",
              "origin-[var(--transform-origin)] transition-[opacity,transform] duration-150 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0 motion-reduce:transition-none"
            )}
          >
            <Base.Empty className="px-3.5 py-2.5 text-sm text-muted-foreground empty:hidden">{emptyText}</Base.Empty>
            <Base.List>
              {(option: ComboboxOption) => (
                <Base.Item
                  key={option.value}
                  value={option}
                  disabled={option.disabled}
                  className="flex cursor-pointer items-center gap-3 border-l-2 border-transparent px-3.5 py-2 text-[15px] outline-none select-none data-disabled:cursor-default data-disabled:opacity-40 data-highlighted:border-primary data-highlighted:bg-card data-selected:font-medium"
                >
                  <span className="flex w-3 shrink-0">
                    <Base.ItemIndicator className="text-primary-text">
                      <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3" fill="none">
                        <path d="M2 6.5L5 9L10 3" stroke="currentColor" strokeWidth="1.75" />
                      </svg>
                    </Base.ItemIndicator>
                  </span>
                  <span className="flex-1">{option.label}</span>
                  {option.hint && <span className="font-mono text-xs text-muted-foreground">{option.hint}</span>}
                </Base.Item>
              )}
            </Base.List>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}

export { Combobox }
export type { ComboboxOption, ComboboxProps }
