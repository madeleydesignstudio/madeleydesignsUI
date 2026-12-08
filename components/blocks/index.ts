import type { ComponentType } from "react"

import { CodeExample } from "@/registry/blocks/code-example/code-example"
import codeExampleSource from "@/registry/blocks/code-example/code-example.tsx?raw"
import { DrawingSchedule } from "@/registry/blocks/drawing-schedule/drawing-schedule"
import drawingScheduleSource from "@/registry/blocks/drawing-schedule/drawing-schedule.tsx?raw"
import { Pricing } from "@/registry/blocks/pricing/pricing"
import pricingSource from "@/registry/blocks/pricing/pricing.tsx?raw"
import { ProjectBoard } from "@/registry/blocks/project-board/project-board"
import projectBoardSource from "@/registry/blocks/project-board/project-board.tsx?raw"
import { StudioHero } from "@/registry/blocks/studio-hero/studio-hero"
import studioHeroSource from "@/registry/blocks/studio-hero/studio-hero.tsx?raw"

// Block files already import from "@/components/ui/x", the installed path.
export const blockViews: Record<string, { Block: ComponentType; source: string }> = {
  "project-board": { Block: ProjectBoard, source: projectBoardSource },
  "drawing-schedule": { Block: DrawingSchedule, source: drawingScheduleSource },
  "studio-hero": { Block: StudioHero, source: studioHeroSource },
  pricing: { Block: Pricing, source: pricingSource },
  "code-example": { Block: CodeExample as unknown as ComponentType, source: codeExampleSource },
}
