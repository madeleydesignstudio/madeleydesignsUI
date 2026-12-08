import type { Metadata, Viewport } from "next"

import { Header } from "@/components/site/header"
import { SearchPalette, type SearchItem } from "@/components/site/search"
import { themeScript } from "@/components/site/theme"
import { blocks } from "@/lib/blocks"
import { docs, outline } from "@/lib/docs"
import { site } from "@/lib/site"

import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: components for software that does real work`, template: `%s | ${site.name}` },
  description: site.description,
  icons: { icon: "/favicon.svg" },
  alternates: { types: { "text/plain": "/llms.txt" } },
  openGraph: { siteName: site.name, type: "website" },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8eacd" },
    { media: "(prefers-color-scheme: dark)", color: "#2a2523" },
  ],
}

function searchIndex(): SearchItem[] {
  const items: SearchItem[] = []
  for (const doc of docs) {
    const component = doc.section !== "Get started"
    items.push({
      kind: component ? "Components" : "Docs",
      title: doc.title,
      sub: doc.description,
      meta: component ? `${site.registryNamespace}/${doc.slug}` : `/docs/${doc.slug}`,
      href: `/docs/${doc.slug}`,
    })
    for (const heading of outline(doc)) {
      items.push({
        kind: "Docs",
        title: `${doc.title}: ${heading.text}`,
        sub: doc.section,
        meta: `/docs/${doc.slug}#${heading.id}`,
        href: `/docs/${doc.slug}#${heading.id}`,
      })
    }
    if (component) {
      items.push({
        kind: "Actions",
        title: `Copy install command for ${doc.title}`,
        sub: `bunx shadcn@latest add ${site.registryNamespace}/${doc.slug}`,
        copy: `bunx shadcn@latest add ${site.registryNamespace}/${doc.slug}`,
      })
      items.push({
        kind: "Actions",
        title: `Open ${doc.title} in Claude`,
        sub: "Send the Markdown page to an agent",
        href: `https://claude.ai/new?q=${encodeURIComponent(`Read ${site.url}/docs/${doc.slug}.md and help me use this component.`)}`,
        external: true,
      })
    }
  }
  for (const block of blocks) {
    items.push({
      kind: "Components",
      title: `${block.name} block`,
      sub: block.description,
      meta: `${site.registryNamespace}/${block.slug}`,
      href: `/blocks#${block.slug}`,
    })
  }
  return items
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-frame">
        <Header />
        <div id="main" className="mx-2 mb-2 overflow-x-clip rounded-b-lg rounded-tl-lg bg-background lg:rounded-tr-lg">
          {children}
        </div>
        <SearchPalette items={searchIndex()} />
      </body>
    </html>
  )
}
