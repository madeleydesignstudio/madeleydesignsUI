"use client"

import { useEffect, useRef, useState } from "react"

import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

import { Chevron } from "./icons"

/** Split button: copy the page as Markdown, or open it elsewhere. */
export function CopyPage({ slug, className }: { slug: string; className?: string }) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const mdPath = `/docs/${slug}.md`
  const prompt = encodeURIComponent(`Read ${site.url}${mdPath} and help me use it in my project.`)

  useEffect(() => {
    if (!open) return
    const close = (event: MouseEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !root.current?.contains(event.target as Node))
        setOpen(false)
    }
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", close)
    return () => {
      document.removeEventListener("mousedown", close)
      document.removeEventListener("keydown", close)
    }
  }, [open])

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    const response = await fetch(mdPath)
    await navigator.clipboard.writeText(await response.text())
    setCopied(true)
    setOpen(false)
  }

  const items = [
    { label: "Copy page", sub: "as Markdown", onClick: copy },
    { label: "View as Markdown", sub: mdPath, href: mdPath },
    { label: "Open in Claude", sub: "with this page attached", href: `https://claude.ai/new?q=${prompt}` },
    { label: "Open in ChatGPT", sub: "with this page attached", href: `https://chatgpt.com/?q=${prompt}` },
  ]

  return (
    <div ref={root} className={cn("relative w-fit", className)}>
      <div className="flex rounded-md border border-border bg-card">
        <button
          type="button"
          onClick={copy}
          className="flex flex-1 cursor-pointer items-center justify-center gap-2 px-3 py-1.5 text-sm font-medium hover:bg-background/40"
        >
          {copied && <span aria-hidden="true" className="size-1.5 rounded-full bg-ok" />}
          <span aria-live="polite">{copied ? "Copied" : "Copy page"}</span>
        </button>
        <button
          type="button"
          aria-label="More ways to use this page"
          aria-expanded={open}
          aria-haspopup="menu"
          onClick={() => setOpen((value) => !value)}
          className="grid cursor-pointer place-items-center border-l border-border px-2.5 hover:bg-background/40"
        >
          <Chevron />
        </button>
      </div>
      {open && (
        <div
          role="menu"
          className="absolute top-full right-0 z-30 mt-1.5 flex w-[250px] flex-col rounded-md border border-foreground/90 bg-popover py-1.5 dark:border-foreground/25"
        >
          {items.map((item) => {
            const body = (
              <>
                <span className="text-sm font-medium">{item.label}</span>
                <span className="font-mono text-[11px] text-muted-foreground">{item.sub}</span>
              </>
            )
            const style =
              "flex cursor-pointer flex-col gap-px border-l-2 border-transparent px-3.5 py-2 text-left no-underline hover:border-primary hover:bg-card focus-visible:border-primary focus-visible:bg-card focus-visible:outline-none"
            return item.href ? (
              <a
                key={item.label}
                role="menuitem"
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className={style}
              >
                {body}
              </a>
            ) : (
              <button key={item.label} type="button" role="menuitem" onClick={item.onClick} className={style}>
                {body}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
