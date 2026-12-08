"use client"

import { useState } from "react"

import { Kanban } from "@/registry/madeleydesigns/kanban/kanban"

const columns = [
  { id: "shape", title: "Shape" },
  { id: "build", title: "Build" },
  { id: "review", title: "Review" },
  { id: "done", title: "Done" },
]

const start = [
  { id: "t1", column: "shape", title: "Map the drawing approval flow", ref: "MDS-12", who: "DM" },
  { id: "t2", column: "shape", title: "Price the site diary module", ref: "MDS-15", who: "AK" },
  { id: "t3", column: "build", title: "Calc sheet export to PDF", ref: "MDS-09", who: "DM" },
  { id: "t4", column: "build", title: "Revision history on drawings", ref: "MDS-11", who: "JP" },
  { id: "t5", column: "review", title: "Client sign-off screen", ref: "MDS-07", who: "AK" },
  { id: "t6", column: "done", title: "Single sign-on with Microsoft", ref: "MDS-03", who: "JP" },
]

export default function KanbanDemo() {
  const [items, setItems] = useState(start)
  return (
    <Kanban
      label="Project board"
      columns={columns}
      items={items}
      onItemsChange={setItems}
      className="w-full"
      renderCard={(item) => (
        <span className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
          {item.ref}
          <span className="grid size-5 place-items-center rounded-full bg-foreground text-[9px] text-background">{item.who}</span>
        </span>
      )}
    />
  )
}
