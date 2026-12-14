"use client"

import { useState } from "react"

import { FileTree, type FileNode } from "@/registry/madeleydesigns/file-tree/file-tree"

const nodes: FileNode[] = [
  {
    name: "drawings",
    children: [{ name: "S-101-slab.pdf" }, { name: "S-102-framing.pdf" }, { name: "A-201-plan.pdf" }],
  },
  {
    name: "calculations",
    children: [{ name: "beam-b1.xlsx" }, { name: "column-c3.xlsx" }],
  },
  { name: "brief.md" },
]

export default function FileTreeDemo() {
  const [path, setPath] = useState("drawings/S-101-slab.pdf")
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <FileTree nodes={nodes} value={path} onValueChange={setPath} label="Project files" />
      <p className="m-0 font-mono text-xs text-muted-foreground">{path}</p>
    </div>
  )
}
