"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

type Choice = "light" | "dark" | "system"

/** Runs before paint (see layout) so dark mode never flashes cream. */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`

function apply(choice: Choice) {
  const dark =
    choice === "system"
      ? window.matchMedia("(prefers-color-scheme: dark)").matches
      : choice === "dark"
  document.documentElement.classList.toggle("dark", dark)
  if (choice === "system") localStorage.removeItem("theme")
  else localStorage.setItem("theme", choice)
}

function useTheme() {
  const [choice, setChoice] = useState<Choice>("system")
  const [dark, setDark] = useState(false)
  useEffect(() => {
    const stored = localStorage.getItem("theme")
    setChoice(stored === "light" || stored === "dark" ? stored : "system")
    setDark(document.documentElement.classList.contains("dark"))
    const query = window.matchMedia("(prefers-color-scheme: dark)")
    const follow = () => {
      if (!localStorage.getItem("theme")) {
        apply("system")
        setDark(query.matches)
      }
    }
    query.addEventListener("change", follow)
    return () => query.removeEventListener("change", follow)
  }, [])
  const choose = (next: Choice) => {
    apply(next)
    setChoice(next)
    setDark(document.documentElement.classList.contains("dark"))
  }
  return { choice, dark, choose }
}

/** Header switch: two squares, cream and dark. */
export function ThemeSwitch({ className }: { className?: string }) {
  const { dark, choose } = useTheme()
  return (
    <div
      role="radiogroup"
      aria-label="Theme"
      className={cn("flex gap-0.5 rounded-md border border-border p-[3px]", className)}
    >
      {(["light", "dark"] as const).map((mode) => {
        const on = (mode === "dark") === dark
        return (
          <button
            key={mode}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={mode === "dark" ? "Dark" : "Light"}
            onClick={() => choose(mode)}
            className={cn(
              "grid size-[22px] cursor-pointer place-items-center rounded-[2px] transition-colors duration-150",
              on ? "bg-card" : "hover:bg-border/50"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-2.5 border",
                mode === "dark" ? "bg-[#353535]" : "bg-[#f8eacd]",
                on ? "border-foreground/90" : "border-foreground/40"
              )}
            />
          </button>
        )
      })}
    </div>
  )
}

/** Mobile menu: Light, Dark or System. */
export function ThemeSegmented() {
  const { choice, choose } = useTheme()
  return (
    <div role="radiogroup" aria-label="Theme" className="flex overflow-hidden rounded-md border border-border">
      {(["light", "dark", "system"] as const).map((mode, index) => (
        <button
          key={mode}
          type="button"
          role="radio"
          aria-checked={choice === mode}
          onClick={() => choose(mode)}
          className={cn(
            "cursor-pointer px-2.5 py-1 text-[13px] capitalize",
            index > 0 && "border-l border-border",
            choice === mode ? "bg-foreground text-background" : "hover:bg-card"
          )}
        >
          {mode}
        </button>
      ))}
    </div>
  )
}

/** One button that flips light and dark, for the header. */
export function ThemeToggle({ className }: { className?: string }) {
  const { dark, choose } = useTheme()
  return (
    <button
      type="button"
      onClick={() => choose(dark ? "light" : "dark")}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={cn(
        "grid size-8 cursor-pointer place-items-center rounded-md transition-colors duration-150 hover:bg-background/60",
        className
      )}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="currentColor">
        {dark ? (
          <>
            <rect x="6" y="6" width="4" height="4" />
            <rect x="7" y="1" width="2" height="2" />
            <rect x="7" y="13" width="2" height="2" />
            <rect x="1" y="7" width="2" height="2" />
            <rect x="13" y="7" width="2" height="2" />
            <rect x="3" y="3" width="2" height="2" />
            <rect x="11" y="11" width="2" height="2" />
            <rect x="11" y="3" width="2" height="2" />
            <rect x="3" y="11" width="2" height="2" />
          </>
        ) : (
          <path d="M9.5 1.5A6.5 6.5 0 1 0 14.5 9 5 5 0 0 1 9.5 1.5Z" />
        )}
      </svg>
    </button>
  )
}
