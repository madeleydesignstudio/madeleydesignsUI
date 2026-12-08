"use client"

import { useState } from "react"

import type { CodeSample } from "@/lib/docs"
import { cn } from "@/lib/utils"

import { CodeBlock } from "./code-block"

const MANAGERS = [
  { name: "bun", run: "bunx" },
  { name: "npm", run: "npx" },
  { name: "pnpm", run: "pnpm dlx" },
  { name: "yarn", run: "yarn dlx" },
] as const

export function TabRow({
  label,
  options,
  value,
  onChange,
  mono,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
  mono?: boolean
}) {
  return (
    <div role="tablist" aria-label={label} className="flex gap-6 overflow-x-auto border-b border-border scrollbar-none">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          role="tab"
          aria-selected={option === value}
          onClick={() => onChange(option)}
          className={cn(
            "-mb-px shrink-0 cursor-pointer border-b-2 pt-1 pb-2.5",
            mono ? "font-mono text-sm" : "text-base",
            option === value
              ? "border-primary font-medium text-foreground"
              : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
          )}
        >
          {option}
        </button>
      ))}
    </div>
  )
}

export function InstallTabs({ item, namespace }: { item: string; namespace: string }) {
  const [manager, setManager] = useState<string>("bun")
  const run = MANAGERS.find((entry) => entry.name === manager)?.run ?? "bunx"
  return (
    <div className="flex flex-col gap-6">
      <TabRow
        label="Package manager"
        options={MANAGERS.map((entry) => entry.name)}
        value={manager}
        onChange={setManager}
        mono
      />
      <CodeBlock sample={{ file: "terminal", lang: "bash", code: `$ ${run} shadcn@latest add ${namespace}/${item}` }} />
    </div>
  )
}

export function FrameworkTabs({ frameworks }: { frameworks: { name: string; sample: CodeSample }[] }) {
  const [name, setName] = useState(frameworks[0].name)
  const active = frameworks.find((framework) => framework.name === name) ?? frameworks[0]
  return (
    <div className="flex flex-col gap-4">
      <TabRow label="Framework" options={frameworks.map((framework) => framework.name)} value={name} onChange={setName} />
      <CodeBlock sample={active.sample} />
    </div>
  )
}
