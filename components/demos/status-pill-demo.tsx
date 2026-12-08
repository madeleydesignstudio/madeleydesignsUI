import { StatusPill } from "@/registry/madeleydesigns/status-pill/status-pill"

export default function StatusPillDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <StatusPill tone="ok" pulse>
        live
      </StatusPill>
      <StatusPill tone="new">new</StatusPill>
      <StatusPill tone="waiting">waiting on client</StatusPill>
      <StatusPill tone="blocked">blocked</StatusPill>
      <StatusPill tone="off">archived</StatusPill>
    </div>
  )
}
