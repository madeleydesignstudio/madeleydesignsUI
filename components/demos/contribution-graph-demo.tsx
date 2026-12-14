"use client"

import { ContributionGraph, type ContributionDay } from "@/registry/madeleydesigns/contribution-graph/contribution-graph"

function yearOf(year: number): ContributionDay[] {
  const days: ContributionDay[] = []
  for (let cursor = new Date(Date.UTC(year, 0, 1)); cursor.getUTCFullYear() === year; ) {
    const seed = cursor.getUTCMonth() * 31 + cursor.getUTCDate()
    const count = seed % 6 === 0 ? 0 : seed % 5
    const month = String(cursor.getUTCMonth() + 1).padStart(2, "0")
    const day = String(cursor.getUTCDate()).padStart(2, "0")
    days.push({ date: `${year}-${month}-${day}`, count })
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }
  return days
}

export default function ContributionGraphDemo() {
  return (
    <ContributionGraph
      className="max-w-3xl"
      label="Drawings issued in 2026"
      days={yearOf(2026)}
    />
  )
}
