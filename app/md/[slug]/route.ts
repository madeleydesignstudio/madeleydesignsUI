import { docs, getDoc } from "@/lib/docs"
import { docToMarkdown } from "@/lib/markdown"

// Served at /docs/{slug}.md through the rewrite in next.config.ts.
export const dynamicParams = false

export function generateStaticParams() {
  return docs.map((doc) => ({ slug: doc.slug }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = getDoc(slug)
  if (!doc) return new Response("Not found", { status: 404 })
  return new Response(docToMarkdown(doc), {
    headers: { "content-type": "text/markdown; charset=utf-8", "cache-control": "public, max-age=3600" },
  })
}
