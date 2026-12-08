import Link from "next/link"

import { Footer } from "@/components/site/footer"
import { Arrow } from "@/components/site/icons"

export default function NotFound() {
  return (
    <>
      <main className="flex min-h-[calc(100svh-var(--header)-0.5rem-73px)] flex-col justify-center gap-6 px-6 py-16 md:px-[60px]">
        <img src="/pixel/hook.png" alt="" width={66} height={102} className="pixelated" />
        <h1 className="m-0 max-w-[14ch] text-[clamp(2.5rem,6vw,5.25rem)] leading-[0.95] font-bold tracking-[-0.03em]">
          Nothing hangs here.
        </h1>
        <p className="m-0 max-w-[48ch] text-lg leading-relaxed">
          This page does not exist, or it moved. The components and their docs are a click away.
        </p>
        <Link
          href="/components"
          className="flex w-fit items-center gap-3 rounded-md bg-primary px-5 py-3 font-medium text-primary-foreground no-underline [--ring:var(--primary-foreground)] hover:bg-primary-deep"
        >
          Browse components <Arrow />
        </Link>
      </main>
      <Footer />
    </>
  )
}
