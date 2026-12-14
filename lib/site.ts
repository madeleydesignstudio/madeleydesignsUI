export const site = {
  name: "madeleydesignsUI",
  url: "https://ui.madeleydesignstudio.com",
  description:
    "Open-source React components from madeleydesignstudio. Ruled, accessible and quiet in motion. Install with the shadcn CLI and own the code.",
  github: "https://github.com/madeleydesignstudio/madeleydesignsUI",
  studio: "https://madeleydesignstudio.com",
  getYourSoftware: "https://madeleydesignstudio.com/get-your-software",
  registryNamespace: "@madeleydesigns",
  updated: "2026-12-10",
}

export type Category = "Motion" | "Interface" | "Forms" | "Data" | "Code" | "Engineering"
export type Status = "released" | "new" | "beta"

export type CatalogueEntry = {
  slug: string
  name: string
  category: Category
  description: string
  /** Built and documented. The rest are listed as coming next. */
  live: boolean
  status?: Status
}

export const catalogue: CatalogueEntry[] = [
  { slug: "pixel-wipe", name: "Pixel Wipe", category: "Motion", description: "Page and section transitions in stepped red tiles.", live: true, status: "new" },
  { slug: "ruled-reveal", name: "Ruled Reveal", category: "Motion", description: "Hairlines draw across, then the cells fill.", live: true, status: "released" },
  { slug: "split-statement", name: "Split Statement", category: "Motion", description: "Headlines revealed line by line.", live: true, status: "new" },
  { slug: "number-ticker", name: "Number Ticker", category: "Motion", description: "Counts up to a value in tabular figures.", live: true, status: "new" },
  { slug: "marquee", name: "Marquee", category: "Motion", description: "A slow loop of names, divided by hairlines.", live: true, status: "new" },
  { slug: "rivet-grid", name: "Rivet Grid", category: "Motion", description: "A hairline grid whose rivets follow the cursor.", live: true, status: "new" },
  { slug: "stepped-strip", name: "Stepped Strip", category: "Motion", description: "A red pixel strip that builds on scroll.", live: true, status: "new" },
  { slug: "pipeline", name: "Pipeline", category: "Interface", description: "The Shape, Build and Support step track.", live: true, status: "released" },
  { slug: "receipt-panel", name: "Receipt Panel", category: "Interface", description: "A live summary whose rows jump back to edit.", live: true, status: "new" },
  { slug: "currency-switch", name: "Currency Switch", category: "Interface", description: "GBP, USD and EUR, picked from where you are.", live: true, status: "released" },
  { slug: "status-pill", name: "Status Pill", category: "Interface", description: "Live, new, waiting and blocked in one pill.", live: true, status: "new" },
  { slug: "ruled-cells", name: "Ruled Cells", category: "Interface", description: "Equal cells that share their hairlines.", live: true, status: "new" },
  { slug: "dialog-stack", name: "Dialog Stack", category: "Interface", description: "Steps that stack like sheets of paper.", live: true, status: "new" },
  { slug: "combobox", name: "Combobox", category: "Forms", description: "A searchable select on Base UI.", live: true, status: "new" },
  { slug: "conversational-form", name: "Conversational Form", category: "Forms", description: "One question per screen, plain form underneath.", live: true, status: "new" },
  { slug: "dropzone", name: "Dropzone", category: "Forms", description: "Drop drawings and briefs, with progress.", live: true, status: "new" },
  { slug: "kanban", name: "Kanban", category: "Data", description: "Drag cards between columns, by keyboard too.", live: true, status: "new" },
  { slug: "data-table", name: "Data Table", category: "Data", description: "Sort, search and page a ruled table.", live: true, status: "new" },
  { slug: "gantt", name: "Gantt", category: "Data", description: "Programme bars on a week grid.", live: true, status: "new" },
  { slug: "contribution-graph", name: "Contribution Graph", category: "Data", description: "A year of activity in red squares.", live: true, status: "new" },
  { slug: "code-panel", name: "Code Panel", category: "Code", description: "Shiki highlighting with file tabs and copy.", live: true, status: "new" },
  { slug: "file-tree", name: "File Tree", category: "Code", description: "Folders and files you can open with the keyboard.", live: true, status: "new" },
  { slug: "drawing-register", name: "Drawing Register", category: "Engineering", description: "Drawing numbers, revisions and status.", live: true, status: "beta" },
  { slug: "calc-readout", name: "Calc Readout", category: "Engineering", description: "Inputs, a result with units, and a check.", live: true, status: "new" },
  { slug: "measure-ruler", name: "Measure Ruler", category: "Engineering", description: "Scale bars and dimension lines for drawings.", live: true, status: "new" },
]

export const liveComponents = catalogue.filter((entry) => entry.live)
export const categories: Category[] = ["Motion", "Interface", "Forms", "Data", "Code", "Engineering"]
