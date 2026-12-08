"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

import { docs, docSections } from "@/lib/docs"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

import { Arrow, Chevron, Mark, SearchIcon } from "./icons"
import { openSearch } from "./search"
import { ThemeSegmented, ThemeSwitch } from "./theme"

const nav = [
  { label: "Components", href: "/components", match: (path: string) => path.startsWith("/components") },
  {
    label: "Docs",
    href: "/docs/introduction",
    match: (path: string) => path.startsWith("/docs") && path !== "/docs/agents",
  },
  { label: "Agents", href: "/docs/agents", match: (path: string) => path === "/docs/agents" },
]

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5 text-[17px] font-bold tracking-[-0.02em]">
      <Mark />
      <span>
        madeleydesigns<span className="text-primary-text">UI.</span>
      </span>
    </span>
  )
}

export function Header() {
  const pathname = usePathname()
  const [menu, setMenu] = useState(false)

  useEffect(() => setMenu(false), [pathname])
  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : ""
  }, [menu])

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <header className="fixed inset-x-0 top-0 z-40 flex h-[50px] items-stretch border-b border-border bg-background">
        <Link href="/" className="flex items-center px-5 no-underline md:px-6" aria-label={`${site.name} home`}>
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="ml-auto hidden items-stretch lg:flex">
          {nav.map((item) => {
            const current = item.match(pathname)
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "flex items-center border-l border-border px-5 text-sm font-medium no-underline transition-colors duration-150 focus-visible:-outline-offset-2",
                  current ? "bg-card text-primary-text shadow-[inset_0_-2px_0_var(--primary)]" : "hover:bg-card"
                )}
              >
                {item.label}
              </Link>
            )
          })}
          <button
            type="button"
            onClick={openSearch}
            className="flex cursor-pointer items-center gap-3 border-l border-border px-5 text-sm text-muted-foreground transition-colors duration-150 hover:bg-card focus-visible:-outline-offset-2"
          >
            Search components
            <kbd className="rounded-sm border border-border bg-card px-1.5 font-mono text-[11px]">⌘K</kbd>
          </button>
          <a
            href={site.github}
            className="flex items-center gap-2 border-l border-border px-5 text-sm font-medium no-underline transition-colors duration-150 hover:bg-card focus-visible:-outline-offset-2"
          >
            GitHub <span className="font-mono text-xs font-normal text-muted-foreground">MIT</span>
          </a>
          <div className="flex items-center border-l border-border px-4">
            <ThemeSwitch />
          </div>
        </nav>
        <a
          href={site.getYourSoftware}
          className="hidden items-center gap-3 bg-primary px-6 text-sm text-primary-foreground lowercase no-underline transition-colors duration-150 [--ring:var(--primary-foreground)] hover:bg-primary-deep focus-visible:-outline-offset-4 lg:flex"
        >
          get your software <Arrow />
        </a>
        <button
          type="button"
          onClick={openSearch}
          aria-label="Search"
          className="ml-auto grid w-[50px] cursor-pointer place-items-center border-l border-border lg:hidden"
        >
          <SearchIcon />
        </button>
        <button
          type="button"
          aria-expanded={menu}
          aria-controls="mobile-menu"
          aria-label={menu ? "Close menu" : "Open menu"}
          onClick={() => setMenu((value) => !value)}
          className={cn(
            "grid w-[50px] cursor-pointer place-items-center border-l border-border lg:hidden",
            menu && "bg-foreground text-background"
          )}
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4">
            {menu ? (
              <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="1.5" />
            ) : (
              <path d="M1 3.5H15M1 8H15M1 12.5H15" stroke="currentColor" strokeWidth="1.5" />
            )}
          </svg>
        </button>
      </header>

      {menu && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[50px] bottom-0 z-40 flex flex-col bg-background lg:hidden"
        >
          <div className="flex flex-1 flex-col gap-5 overflow-y-auto px-6 pt-5 pb-6">
            <button
              type="button"
              onClick={() => {
                setMenu(false)
                openSearch()
              }}
              className="flex cursor-pointer items-center gap-2.5 rounded-md border border-border bg-card px-3.5 py-3 text-left text-[15px] text-muted-foreground"
            >
              <SearchIcon /> Search components
            </button>
            <nav aria-label="Mobile">
              {nav.map((item) => {
                const current = item.match(pathname)
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between border-b border-border py-3 text-[26px] tracking-[-0.02em] no-underline",
                      current ? "font-bold text-primary-text" : "font-medium"
                    )}
                  >
                    {item.label}
                    {current && <Chevron />}
                  </Link>
                )
              })}
              <a
                href={site.github}
                className="flex items-center justify-between border-b border-border py-3 text-[26px] font-medium tracking-[-0.02em] no-underline"
              >
                GitHub
              </a>
            </nav>
            {pathname.startsWith("/docs") &&
              docSections.map((section) => (
                <div key={section} className="flex flex-col">
                  <p className="m-0 mb-1 text-xs text-muted-foreground">{section}</p>
                  {docs
                    .filter((doc) => doc.section === section)
                    .map((doc) => {
                      const current = pathname === `/docs/${doc.slug}`
                      return (
                        <Link
                          key={doc.slug}
                          href={`/docs/${doc.slug}`}
                          aria-current={current ? "page" : undefined}
                          className={cn(
                            "border-l-2 py-[7px] pl-3 text-base no-underline",
                            current ? "border-primary bg-card font-medium text-primary-text" : "border-transparent"
                          )}
                        >
                          {doc.title}
                        </Link>
                      )
                    })}
                </div>
              ))}
          </div>
          <div className="flex flex-col gap-3.5 border-t border-border px-6 pt-3.5 pb-6">
            <div className="flex items-center justify-between">
              <span className="text-sm">Theme</span>
              <ThemeSegmented />
            </div>
            <a
              href={site.getYourSoftware}
              className="flex items-center justify-center gap-3 rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground no-underline [--ring:var(--primary-foreground)]"
            >
              Get your software <Arrow />
            </a>
          </div>
        </div>
      )}
    </>
  )
}
