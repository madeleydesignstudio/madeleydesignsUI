"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"

import { docs, docSections } from "@/lib/docs"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

import { Arrow, Chevron, Mark, SearchIcon } from "./icons"
import { openSearch } from "./search"
import { ThemeSegmented, ThemeToggle } from "./theme"

const nav = [
  { label: "Home", href: "/", match: (path: string) => path === "/" },
  { label: "Components", href: "/components", match: (path: string) => path.startsWith("/components") },
  { label: "Blocks", href: "/blocks", match: (path: string) => path.startsWith("/blocks") },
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

/**
 * The header is a tab cut from the page sheet: links sit on the sheet,
 * everything else sits on the frame around it.
 */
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
      <header className="sticky top-0 z-40 flex h-header items-stretch bg-frame px-2 pt-2">
        <Link
          href="/"
          className="flex items-center pr-5 pl-3 no-underline md:pr-6 md:pl-4"
          aria-label={`${site.name} home`}
        >
          <Wordmark />
        </Link>

        <div className="relative flex items-center gap-0.5 rounded-t-lg bg-background px-1.5 max-lg:ml-auto lg:px-2">
          {/* Concave corner where the tab meets the sheet on the left. */}
          <span
            aria-hidden="true"
            className="absolute bottom-0 -left-2 size-2 bg-[radial-gradient(circle_at_0_0,transparent_0.5rem,var(--background)_calc(0.5rem+0.5px))]"
          />
          <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {nav.map((item) => {
              const current = item.match(pathname)
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={current ? "page" : undefined}
                  className={cn(
                    "rounded-md px-3 py-1.5 text-sm no-underline transition-colors duration-150",
                    current
                      ? "bg-frame/80 font-medium text-foreground"
                      : "text-muted-foreground hover:bg-frame/40 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search components (⌘K)"
            className="grid size-8 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-frame/40 hover:text-foreground lg:ml-1.5"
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
              "grid size-8 cursor-pointer place-items-center rounded-md lg:hidden",
              menu ? "bg-foreground text-background" : "hover:bg-frame/40"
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
          {/* The shoulder: an S-curve from the tab down to the sheet. */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 48"
            preserveAspectRatio="none"
            className="absolute top-0 left-full hidden h-full w-16 lg:block"
          >
            <path d="M0 0C30 0 30 48 64 48H0Z" fill="var(--background)" />
          </svg>
        </div>

        <div className="ml-auto hidden items-center gap-1 pr-2 pl-20 text-sm lg:flex">
          <a
            href={site.github}
            className="flex items-center gap-2 rounded-md px-3 py-1.5 no-underline transition-colors duration-150 hover:bg-background/60"
          >
            GitHub <span className="font-mono text-xs text-muted-foreground">MIT</span>
          </a>
          <ThemeToggle />
          <span aria-hidden="true" className="mx-2 h-4 w-px bg-foreground/20" />
          <a
            href={site.getYourSoftware}
            className="flex items-center gap-2 rounded-md px-3 py-1.5 font-medium text-primary-text no-underline transition-colors duration-150 hover:bg-background/60"
          >
            Get your software <Arrow />
          </a>
        </div>
      </header>

      {menu && (
        <div
          id="mobile-menu"
          className="fixed inset-x-2 top-header bottom-2 z-40 flex flex-col rounded-b-lg rounded-tl-lg bg-background lg:hidden"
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
