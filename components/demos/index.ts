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
import RivetGridDemo from "./rivet-grid-demo"
import rivetGridSource from "./rivet-grid-demo.tsx?raw"
import SteppedStripDemo from "./stepped-strip-demo"
import steppedStripSource from "./stepped-strip-demo.tsx?raw"
import RuledCellsDemo from "./ruled-cells-demo"
import ruledCellsSource from "./ruled-cells-demo.tsx?raw"
import DialogStackDemo from "./dialog-stack-demo"
import dialogStackSource from "./dialog-stack-demo.tsx?raw"
import ConversationalFormDemo from "./conversational-form-demo"
import conversationalFormSource from "./conversational-form-demo.tsx?raw"
import DropzoneDemo from "./dropzone-demo"
import dropzoneSource from "./dropzone-demo.tsx?raw"
import GanttDemo from "./gantt-demo"
import ganttSource from "./gantt-demo.tsx?raw"
import ContributionGraphDemo from "./contribution-graph-demo"
import contributionGraphSource from "./contribution-graph-demo.tsx?raw"
import FileTreeDemo from "./file-tree-demo"
import fileTreeSource from "./file-tree-demo.tsx?raw"
import CalcReadoutDemo from "./calc-readout-demo"
import calcReadoutSource from "./calc-readout-demo.tsx?raw"
import MeasureRulerDemo from "./measure-ruler-demo"
import measureRulerSource from "./measure-ruler-demo.tsx?raw"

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
  "rivet-grid": { Demo: RivetGridDemo as ComponentType, source: asInstalled(rivetGridSource) },
  "stepped-strip": { Demo: SteppedStripDemo as ComponentType, source: asInstalled(steppedStripSource) },
  "ruled-cells": { Demo: RuledCellsDemo as ComponentType, source: asInstalled(ruledCellsSource) },
  "dialog-stack": { Demo: DialogStackDemo as ComponentType, source: asInstalled(dialogStackSource) },
  "conversational-form": { Demo: ConversationalFormDemo as ComponentType, source: asInstalled(conversationalFormSource) },
  dropzone: { Demo: DropzoneDemo as ComponentType, source: asInstalled(dropzoneSource) },
  gantt: { Demo: GanttDemo as ComponentType, source: asInstalled(ganttSource) },
  "contribution-graph": { Demo: ContributionGraphDemo as ComponentType, source: asInstalled(contributionGraphSource) },
  "file-tree": { Demo: FileTreeDemo as ComponentType, source: asInstalled(fileTreeSource) },
  "calc-readout": { Demo: CalcReadoutDemo as ComponentType, source: asInstalled(calcReadoutSource) },
  "measure-ruler": { Demo: MeasureRulerDemo as ComponentType, source: asInstalled(measureRulerSource) },
}
