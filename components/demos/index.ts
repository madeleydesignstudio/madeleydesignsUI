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
import NumberTickerDemo from "./number-ticker-demo"
import numberTickerSource from "./number-ticker-demo.tsx?raw"
import SplitStatementDemo from "./split-statement-demo"
import splitStatementSource from "./split-statement-demo.tsx?raw"
import MarqueeDemo from "./marquee-demo"
import marqueeSource from "./marquee-demo.tsx?raw"
import StatusPillDemo from "./status-pill-demo"
import statusPillSource from "./status-pill-demo.tsx?raw"
import CodePanelDemo from "./code-panel-demo"
import codePanelSource from "./code-panel-demo.tsx?raw"
import ComboboxDemo from "./combobox-demo"
import comboboxSource from "./combobox-demo.tsx?raw"
import KanbanDemo from "./kanban-demo"
import kanbanSource from "./kanban-demo.tsx?raw"
import DataTableDemo from "./data-table-demo"
import dataTableSource from "./data-table-demo.tsx?raw"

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
  "number-ticker": { Demo: NumberTickerDemo as ComponentType, source: asInstalled(numberTickerSource) },
  "split-statement": { Demo: SplitStatementDemo as ComponentType, source: asInstalled(splitStatementSource) },
  "marquee": { Demo: MarqueeDemo as ComponentType, source: asInstalled(marqueeSource) },
  "status-pill": { Demo: StatusPillDemo as ComponentType, source: asInstalled(statusPillSource) },
  "code-panel": { Demo: CodePanelDemo as ComponentType, source: asInstalled(codePanelSource) },
  "combobox": { Demo: ComboboxDemo as ComponentType, source: asInstalled(comboboxSource) },
  "kanban": { Demo: KanbanDemo as ComponentType, source: asInstalled(kanbanSource) },
  "data-table": { Demo: DataTableDemo as ComponentType, source: asInstalled(dataTableSource) },
}
