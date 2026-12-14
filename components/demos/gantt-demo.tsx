"use client"

import { Gantt, type GanttTask } from "@/registry/madeleydesigns/gantt/gantt"

const tasks: GanttTask[] = [
  { id: "survey", name: "Survey", start: 0, weeks: 2 },
  { id: "design", name: "Design", start: 1, weeks: 4 },
  { id: "steel", name: "Steelwork", start: 4, weeks: 5 },
  { id: "review", name: "Review", start: 8, weeks: 2 },
]

const weeks = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10"]

export default function GanttDemo() {
  return <Gantt caption="Steel package" tasks={tasks} weeks={weeks} today={4} className="max-w-3xl" />
}
