import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { CopyPage } from "@/components/site/copy-page"
import { DocBlocks, Inline } from "@/components/site/doc-blocks"
import { Footer } from "@/components/site/footer"
import { Arrow } from "@/components/site/icons"
import { StatusPill } from "@/components/site/status-pill"
import { docs, docSections, getDoc, neighbours, outline } from "@/lib/docs"
import { catalogue, site } from "@/lib/site"
import { cn } from "@/lib/utils"

export const dynamicParams = false

export function generateStaticParams() {
  return docs.map((doc) => ({ slug: doc.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const doc = getDoc(slug)
  if (!doc) return {}
  return {
    title: doc.title,
    description: doc.description,
    alternates: { canonical: `/docs/${doc.slug}`, types: { "text/markdown": `/docs/${doc.slug}.md` } },
  }
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

function Sidebar({ current }: { current: string }) {
  const comingNext = catalogue.filter((entry) => !entry.live).length
  return (
    <nav aria-label="Documentation" className="flex flex-col gap-6 text-[15px]">
      {docSections.map((section) => (
        <div key={section} className="flex flex-col">
          <p className="m-0 mb-2 text-[13px] text-muted-foreground">{section}</p>
          {docs
            .filter((doc) => doc.section === section)
            .map((doc) => {
              const active = doc.slug === current
              return (
                <Link
                  key={doc.slug}
                  href={`/docs/${doc.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2 border-l-2 py-[5px] pl-3 no-underline transition-colors duration-150",
                    active ? "border-primary bg-card font-medium text-primary-text" : "border-transparent hover:bg-card"
                  )}
                >
                  {doc.title}
                  {doc.status === "new" && (
                    <span aria-label="new" className="size-1.5 bg-[#e45151]" />
                  )}
                </Link>
              )
            })}
        </div>
      ))}
      {comingNext > 0 && (
        <Link href="/components#next" className="text-[13px] text-muted-foreground no-underline hover:text-foreground">
          {comingNext} more coming
        </Link>
      )}
    </nav>
  )
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = getDoc(slug)
  if (!doc) notFound()
  const { previous, next } = neighbours(doc.slug)
  const headings = outline(doc)

  return (
    <div className="grid lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_240px]">
      <aside className="hidden border-r border-border lg:block">
        <div className="sticky top-header max-h-[calc(100svh-var(--header))] overflow-y-auto px-6 py-10">
          <Sidebar current={doc.slug} />
        </div>
      </aside>

      <main className="min-w-0">
        <div className="sticky top-header z-20 flex items-stretch justify-between border-b border-border bg-card lg:hidden">
          <p className="m-0 flex items-center px-6 py-3 text-sm text-muted-foreground">
            {doc.section}&nbsp;&nbsp;/&nbsp;&nbsp;<span className="font-medium text-foreground">{doc.title}</span>
          </p>
          {headings.length > 0 && (
            <details className="group relative border-l border-border">
              <summary className="flex h-full cursor-pointer list-none items-center gap-2 px-6 text-sm [&::-webkit-details-marker]:hidden">
                On this page
              </summary>
              <ul className="absolute top-full right-0 m-0 flex w-64 list-none flex-col border border-border bg-popover p-2">
                {headings.map((heading) => (
                  <li key={heading.id}>
                    <a href={`#${heading.id}`} className="block px-3 py-2 text-sm no-underline hover:bg-card">
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>

        <article className="mx-auto flex max-w-[960px] flex-col gap-6 px-6 pt-10 pb-16 md:px-16 md:pt-12">
          <p className="m-0 text-sm text-muted-foreground max-lg:hidden">
            <Link href="/docs/introduction" className="no-underline hover:text-foreground">
              Docs
            </Link>
            &nbsp;&nbsp;/&nbsp;&nbsp;{doc.section}&nbsp;&nbsp;/&nbsp;&nbsp;
            <span className="text-foreground">{doc.title}</span>
          </p>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-4">
              <h1 className="m-0 text-[44px] leading-none font-bold tracking-[-0.03em] md:text-[60px]">{doc.title}</h1>
              {doc.status && <StatusPill status={doc.status} />}
            </div>
            <CopyPage slug={doc.slug} />
          </div>
          <p className="m-0 max-w-[62ch] text-[19px] leading-[1.6]">
            <Inline text={doc.description} />
          </p>

          <div className="mt-4">
            <DocBlocks doc={doc} />
          </div>

          <div className="mt-10 flex flex-col gap-2 text-sm sm:flex-row sm:justify-between">
            <a
              href={`${site.github}/blob/main/lib/docs.ts`}
              className="w-fit text-primary-text underline-offset-4 hover:underline"
            >
              Edit this page on GitHub
            </a>
            <span className="text-muted-foreground">
              Last updated <time dateTime={doc.updated}>{dateFormat.format(new Date(doc.updated))}</time>
            </span>
          </div>
          <nav aria-label="Previous and next" className="grid border border-border sm:grid-cols-2">
            {previous ? (
              <Link href={`/docs/${previous.slug}`} className="flex flex-col gap-1.5 px-6 py-5 no-underline hover:bg-card">
                <span className="text-[13px] text-muted-foreground">Previous</span>
                <span className="flex items-center gap-3 text-2xl font-medium">
                  <Arrow direction="left" /> {previous.title}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/docs/${next.slug}`}
                className="flex flex-col items-end gap-1.5 border-border bg-card px-6 py-5 text-right no-underline hover:bg-background max-sm:border-t sm:border-l"
              >
                <span className="text-[13px] text-muted-foreground">Next</span>
                <span className="flex items-center gap-3 text-2xl font-medium text-primary-text">
                  {next.title} <Arrow />
                </span>
              </Link>
            )}
          </nav>
        </article>
        <Footer />
      </main>

      <aside className="hidden xl:block">
        <div className="sticky top-header flex flex-col gap-10 px-6 py-[72px]">
          {headings.length > 0 && (
            <nav aria-label="On this page" className="flex flex-col">
              <p className="m-0 mb-3 text-[13px] text-muted-foreground">On this page</p>
              {headings.map((heading) => (
                <a
                  key={heading.id}
                  href={`#${heading.id}`}
                  className="border-l border-border py-1.5 pl-3 text-sm no-underline hover:border-primary hover:text-primary-text"
                >
                  {heading.text}
                </a>
              ))}
            </nav>
          )}
          <img src="/pixel/compass.png" alt="" width={64} height={61} className="pixelated" />
        </div>
      </aside>
    </div>
  )
}
