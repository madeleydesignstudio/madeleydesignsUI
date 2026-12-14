"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type FileNode = {
  name: string
  /** A folder. Leave it out for a file. An empty array is an empty folder. */
  children?: FileNode[]
}

type FileTreeProps = Omit<React.ComponentProps<"div">, "onChange"> & {
  nodes: FileNode[]
  value?: string
  defaultValue?: string
  onValueChange?: (path: string) => void
  label?: string
}

type Flat = {
  path: string
  name: string
  depth: number
  folder: boolean
  expanded: boolean
  parent: string | null
}

function join(parent: string, name: string) {
  return parent ? `${parent}/${name}` : name
}

function flatten(nodes: FileNode[], parentPath: string, depth: number, open: Set<string>, parent: string | null, out: Flat[]) {
  for (const node of nodes) {
    const path = join(parentPath, node.name)
    const folder = Array.isArray(node.children)
    const expanded = folder && open.has(path)
    out.push({ path, name: node.name, depth, folder, expanded, parent })
    if (folder && expanded && node.children) flatten(node.children, path, depth + 1, open, path, out)
  }
  return out
}

function seed(nodes: FileNode[], selected: string) {
  const open = new Set<string>()
  const walk = (items: FileNode[], parent: string, depth: number) => {
    for (const item of items) {
      if (!item.children) continue
      const path = join(parent, item.name)
      if (depth < 1) open.add(path)
      walk(item.children, path, depth + 1)
    }
  }
  walk(nodes, "", 0)
  if (selected) {
    const parts = selected.split("/")
    let path = ""
    for (let index = 0; index < parts.length - 1; index++) {
      path = join(path, parts[index])
      open.add(path)
    }
  }
  return open
}

/**
 * Folders and files in one tab stop. Arrows move, Right opens a folder,
 * Left closes it, Home and End jump. Paths use `/` between names, so a
 * name itself should not contain one.
 */
function FileTree({ nodes, value, defaultValue = "", onValueChange, label = "Files", className, ...props }: FileTreeProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const selected = value !== undefined ? value : uncontrolled
  const [open, setOpen] = React.useState(() => seed(nodes, value ?? defaultValue))
  const refs = React.useRef(new Map<string, HTMLDivElement>())
  const flatRef = React.useRef<Flat[]>([])

  const choose = React.useCallback(
    (path: string) => {
      if (value === undefined) setUncontrolled(path)
      onValueChange?.(path)
    },
    [onValueChange, value]
  )

  React.useEffect(() => {
    if (!selected) return
    setOpen((prev) => {
      const parts = selected.split("/")
      let path = ""
      let changed = false
      const next = new Set(prev)
      for (let index = 0; index < parts.length - 1; index++) {
        path = join(path, parts[index])
        if (!next.has(path)) {
          next.add(path)
          changed = true
        }
      }
      return changed ? next : prev
    })
  }, [selected])

  const flat = flatten(nodes, "", 0, open, null, [])
  flatRef.current = flat
  const tabbable = flat.some((item) => item.path === selected) ? selected : flat[0]?.path

  function focusPath(path: string) {
    requestAnimationFrame(() => refs.current.get(path)?.focus())
  }

  function toggle(path: string) {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(path)) next.delete(path)
      else next.add(path)
      return next
    })
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const items = flatRef.current
    if (items.length === 0) return
    const index = Math.max(0, items.findIndex((item) => item.path === (document.activeElement as HTMLElement)?.dataset.path))
    const current = items[index]
    const go = (next: number) => {
      const item = items[Math.min(items.length - 1, Math.max(0, next))]
      if (!item) return
      event.preventDefault()
      choose(item.path)
      focusPath(item.path)
    }
    switch (event.key) {
      case "ArrowDown":
        go(index + 1)
        break
      case "ArrowUp":
        go(index - 1)
        break
      case "Home":
        go(0)
        break
      case "End":
        go(items.length - 1)
        break
      case "ArrowRight":
        event.preventDefault()
        if (current?.folder && !current.expanded) toggle(current.path)
        else if (current?.folder && current.expanded) go(index + 1)
        break
      case "ArrowLeft":
        event.preventDefault()
        if (current?.folder && current.expanded) toggle(current.path)
        else if (current?.parent) {
          choose(current.parent)
          focusPath(current.parent)
        }
        break
      case "Enter":
        event.preventDefault()
        if (current) {
          choose(current.path)
          if (current.folder) toggle(current.path)
        }
        break
      default:
        break
    }
  }

  return (
    <div
      data-slot="file-tree"
      role="tree"
      aria-label={label}
      onKeyDown={onKeyDown}
      className={cn("w-full border border-border bg-card py-1 text-sm", className)}
      {...props}
    >
      {flat.map((item) => {
        const picked = item.path === selected
        return (
          <div
            key={item.path}
            ref={(node) => {
              if (node) refs.current.set(item.path, node)
              else refs.current.delete(item.path)
            }}
            role="treeitem"
            data-path={item.path}
            aria-selected={picked}
            aria-expanded={item.folder ? item.expanded : undefined}
            tabIndex={item.path === tabbable ? 0 : -1}
            onClick={() => {
              choose(item.path)
              if (item.folder) toggle(item.path)
            }}
            className={cn(
              "flex cursor-pointer items-center gap-2 py-1.5 pr-3",
              picked ? "bg-background" : "hover:bg-background/60"
            )}
            style={{ paddingLeft: 12 + item.depth * 16 }}
          >
            {item.folder ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 12 12"
                className={cn("size-3 shrink-0 transition-transform duration-150", item.expanded && "rotate-90")}
              >
                <path d="M4 2.5L8 6L4 9.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            ) : (
              <span aria-hidden="true" className="size-1.5 shrink-0 bg-foreground/50" />
            )}
            <span className={cn("truncate", item.folder && "font-medium")}>{item.name}</span>
          </div>
        )
      })}
    </div>
  )
}

export { FileTree }
export type { FileTreeProps, FileNode }
