import type { ComponentType } from "react"

import CurrencySwitchDemo from "./currency-switch-demo"
import currencySwitchSource from "./currency-switch-demo.tsx?raw"
import DrawingRegisterDemo from "./drawing-register-demo"
import drawingRegisterSource from "./drawing-register-demo.tsx?raw"
import PipelineDemo from "./pipeline-demo"
import pipelineSource from "./pipeline-demo.tsx?raw"
import PixelWipeDemo from "./pixel-wipe-demo"
import pixelWipeSource from "./pixel-wipe-demo.tsx?raw"
import ReceiptPanelDemo from "./receipt-panel-demo"
import receiptPanelSource from "./receipt-panel-demo.tsx?raw"
import RuledRevealDemo from "./ruled-reveal-demo"
import ruledRevealSource from "./ruled-reveal-demo.tsx?raw"

// Demo files import from "@/registry/madeleydesigns/x/x"; installed code
// lives at "@/components/ui/x", so show that path in the Code tab.
const asInstalled = (source: string) =>
  source.replace(/@\/registry\/madeleydesigns\/[\w-]+\/([\w-]+)/g, "@/components/ui/$1")

export const demos: Record<string, { Demo: ComponentType; source: string }> = {
  pipeline: { Demo: PipelineDemo, source: asInstalled(pipelineSource) },
  "receipt-panel": { Demo: ReceiptPanelDemo, source: asInstalled(receiptPanelSource) },
  "currency-switch": { Demo: CurrencySwitchDemo, source: asInstalled(currencySwitchSource) },
  "pixel-wipe": { Demo: PixelWipeDemo, source: asInstalled(pixelWipeSource) },
  "ruled-reveal": { Demo: RuledRevealDemo, source: asInstalled(ruledRevealSource) },
  "drawing-register": { Demo: DrawingRegisterDemo, source: asInstalled(drawingRegisterSource) },
}
