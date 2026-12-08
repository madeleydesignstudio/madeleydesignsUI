"use client"

import { useRouter } from "next/navigation"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"

import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

import { SearchIcon } from "./icons"

export type SearchItem = {
  kind: "Components" | "Docs" | "Actions"
  title: string
  sub: string
  meta?: string
  /** Where to go, or what to copy for "copy" actions. */
  href?: string
  copy?: string
  external?: boolean
}

const SCOPES = ["All", "Components", "Docs"] as const
type Scope = (typeof SCOPES)[number]
const OPEN_EVENT = "mds:search"

export function openSearch() {
  window.dispatchEvent(new Event(OPEN_EVENT))
}

export function SearchTrigger({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={openSearch} className={className}>
      {children}
    </button>
  )
}

function Highlight({ text, query }: { text: string; query: string }) {
  const index = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (index < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, index)}
      <span className="text-primary-text">{text.slice(index, index + query.length)}</span>
      {text.slice(index + query.length)}
    </>
  )
}

function Key({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded-sm border border-border bg-background px-1.5 py-px font-mono text-[11px] text-muted-foreground">
      {children}
    </kbd>
  )
}

export function SearchPalette({ items }: { items: SearchItem[] }) {
  const router = useRouter()
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState("")
  const [scope, setScope] = useState<Scope>("All")
  const [active, setActive] = useState(0)
  const [notice, setNotice] = useState<string | null>(null)

  const open = useCallback(() => {
    setQuery("")
    setActive(0)
    setNotice(null)
    dialog.current?.showModal()
    requestAnimationFrame(() => input.current?.focus())
  }, [])
  const close = useCallback(() => dialog.current?.close(), [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      const typing = target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)
      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || (event.key === "/" && !typing)) {
        event.preventDefault()
        if (dialog.current?.open) close()
        else open()
      }
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener(OPEN_EVENT, open)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener(OPEN_EVENT, open)
    }
  }, [open, close])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      if (scope !== "All" && item.kind !== scope) return false
      if (!q) return item.kind !== "Actions"
      return `${item.title} ${item.sub} ${item.meta ?? ""}`.toLowerCase().includes(q)
    })
  }, [items, query, scope])

  useEffect(() => setActive(0), [query, scope])

  const run = async (item: SearchItem) => {
    if (item.copy) {
      await navigator.clipboard.writeText(item.copy)
      setNotice(`Copied: ${item.copy}`)
      return
    }
    if (!item.href) return
    close()
    if (item.external) window.open(item.href, "_blank", "noopener")
    else router.push(item.href)
  }

  const groups = (["Components", "Docs", "Actions"] as const)
    .map((kind) => ({ kind, items: results.filter((item) => item.kind === kind) }))
    .filter((group) => group.items.length)
  const flat = groups.flatMap((group) => group.items)

  return (
    <dialog
      ref={dialog}
      aria-label="Search"
      onClick={(event) => {
        if (event.target === dialog.current) close()
      }}
      className="mx-auto mt-[12vh] w-[min(680px,calc(100vw-32px))] max-w-none overflow-hidden rounded-md border border-foreground/90 bg-popover p-0 text-popover-foreground backdrop:bg-[#2a2523]/55 dark:border-foreground/25 dark:backdrop:bg-[#0d0b0a]/60"
    >
      <div className="flex items-center gap-3 border-b border-border py-3.5 pr-4 pl-5">
        <SearchIcon />
        <input
          ref={input}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault()
              setActive((index) => Math.min(index + 1, flat.length - 1))
            } else if (event.key === "ArrowUp") {
              event.preventDefault()
              setActive((index) => Math.max(index - 1, 0))
            } else if (event.key === "Enter" && flat[active]) {
              event.preventDefault()
              run(flat[active])
            } else if (event.key === "Tab") {
              event.preventDefault()
              setScope((current) => SCOPES[(SCOPES.indexOf(current) + (event.shiftKey ? SCOPES.length - 1 : 1)) % SCOPES.length])
            }
          }}
          placeholder="Search components and docs"
          aria-label="Search components and docs"
          aria-controls="search-results"
          aria-activedescendant={flat[active] ? `search-${active}` : undefined}
          className="min-w-0 flex-1 bg-transparent text-xl outline-none placeholder:text-muted-foreground"
        />
        <button type="button" onClick={close} className="cursor-pointer">
          <Key>Esc</Key>
        </button>
      </div>
      <div className="flex gap-5 border-b border-border px-5" role="tablist" aria-label="Scope">
        {SCOPES.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={scope === item}
            onClick={() => setScope(item)}
            className={cn(
              "-mb-px cursor-pointer border-b-2 py-2 text-[13px]",
              scope === item ? "border-primary font-medium" : "border-transparent text-muted-foreground hover:text-foreground"
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div id="search-results" role="listbox" className="max-h-[52vh] overflow-y-auto py-2">
        {flat.length === 0 && (
          <div className="flex flex-col gap-2 px-5 py-6">
            <p className="m-0 text-lg font-medium">Nothing called {query} yet.</p>
            <p className="m-0 text-sm leading-normal">
              We add components when our own projects need one. Ask for it and say what you are building.
            </p>
            <a
              href={`${site.github}/issues/new`}
              className="w-fit text-sm font-medium text-primary-text underline-offset-4 hover:underline"
            >
              Ask for it on GitHub
            </a>
          </div>
        )}
        {groups.map((group) => (
          <div key={group.kind} role="group" aria-label={group.kind}>
            <p className="m-0 px-5 pt-3 pb-1.5 text-xs text-muted-foreground">{group.kind}</p>
            {group.items.map((item) => {
              const index = flat.indexOf(item)
              const selected = index === active
              return (
                <div
                  key={`${item.kind}-${item.title}`}
                  id={`search-${index}`}
                  role="option"
                  aria-selected={selected}
                  onMouseMove={() => setActive(index)}
                  onClick={() => run(item)}
                  className={cn(
                    "flex cursor-pointer items-center gap-3.5 border-l-2 py-2.5 pr-4 pl-[18px]",
                    selected ? "border-primary bg-card" : "border-transparent"
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-2 shrink-0",
                      item.kind === "Components" ? (selected ? "bg-primary" : "bg-foreground") : "border border-foreground/70"
                    )}
                  />
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate font-medium">
                      <Highlight text={item.title} query={query.trim()} />
                    </span>
                    <span className="truncate text-[13px] text-muted-foreground">{item.sub}</span>
                  </span>
                  {item.meta && (
                    <span className="hidden font-mono text-xs text-muted-foreground sm:block">{item.meta}</span>
                  )}
                  {selected && <Key>Enter</Key>}
                </div>
              )
            })}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4 border-t border-border bg-card px-5 py-2.5 text-xs text-muted-foreground">
        {notice ? (
          <span className="flex items-center gap-2 text-foreground" aria-live="polite">
            <span className="size-1.5 rounded-full bg-ok" />
            {notice}
          </span>
        ) : (
          <>
            <span className="hidden items-center gap-1.5 sm:flex">
              <Key>Up</Key>
              <Key>Down</Key> move
            </span>
            <span className="hidden items-center gap-1.5 sm:flex">
              <Key>Enter</Key> open
            </span>
            <span className="hidden items-center gap-1.5 sm:flex">
              <Key>Tab</Key> change scope
            </span>
          </>
        )}
        <span className="ml-auto font-mono">
          {flat.length} result{flat.length === 1 ? "" : "s"}
        </span>
      </div>
    </dialog>
  )
}
