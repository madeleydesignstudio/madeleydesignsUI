import { site } from "@/lib/site"

export function Footer() {
  return (
    <footer className="flex flex-col gap-2 border-t border-border px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-[60px]">
      <p className="m-0">
        Made by{" "}
        <a href={site.studio} className="underline-offset-4 hover:underline">
          madeleydesignstudio
        </a>
        . Components MIT licensed.
      </p>
      <p className="m-0 flex gap-5 font-mono">
        <a href="/llms.txt" className="underline-offset-4 hover:underline">
          /llms.txt
        </a>
        <a href="/r/registry.json" className="underline-offset-4 hover:underline">
          /r/registry.json
        </a>
      </p>
    </footer>
  )
}
