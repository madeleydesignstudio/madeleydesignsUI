"use client"

import { SplitStatement } from "@/registry/madeleydesigns/split-statement/split-statement"

export default function SplitStatementDemo() {
  return (
    <SplitStatement
      as="h2"
      onView={false}
      lines={["We build the software", "that runs the work", "behind the work."]}
      className="w-full max-w-[760px] text-[clamp(2.25rem,5vw,4rem)] leading-[1] font-bold tracking-[-0.035em]"
    />
  )
}
