"use client"

import { useState } from "react"

import { Pipeline, PipelineStep } from "@/registry/madeleydesigns/pipeline/pipeline"

const steps = ["shape", "build", "support"]

export default function PipelineDemo() {
  const [current, setCurrent] = useState("build")
  const index = steps.indexOf(current)

  return (
    <div className="flex w-full max-w-[720px] flex-col gap-8">
      <Pipeline current={current} onStepClick={setCurrent}>
        <PipelineStep id="shape" title="Shape" duration="2 weeks">
          A fixed-price sprint to scope the risky part.
        </PipelineStep>
        <PipelineStep id="build" title="Build" duration="3–16 weeks">
          Paid in milestones as working software lands.
        </PipelineStep>
        <PipelineStep id="support" title="Support" duration="monthly">
          Hosting, fixes and small improvements.
        </PipelineStep>
      </Pipeline>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setCurrent(steps[index - 1])}
          className="cursor-pointer rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium hover:border-foreground disabled:cursor-default disabled:opacity-40"
        >
          Back a step
        </button>
        <button
          type="button"
          disabled={index === steps.length - 1}
          onClick={() => setCurrent(steps[index + 1])}
          className="cursor-pointer rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary-deep disabled:cursor-default disabled:opacity-40"
        >
          Next step
        </button>
      </div>
    </div>
  )
}
