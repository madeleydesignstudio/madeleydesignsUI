import { site } from "./site"

export type BlockCategory = "Applications" | "Websites"

export type BlockEntry = {
  slug: string
  name: string
  category: BlockCategory
  description: string
  /** Components from this library the block is built from. */
  uses: string[]
  /** Third-party libraries it relies on, through those components. */
  libraries: string[]
}

export const blocks: BlockEntry[] = [
  {
    slug: "project-board",
    name: "Project Board",
    category: "Applications",
    description: "A project's board with a person filter, live counts and drag-and-drop cards.",
    uses: ["kanban", "combobox", "number-ticker", "status-pill"],
    libraries: ["dnd-kit", "Base UI", "motion"],
  },
  {
    slug: "drawing-schedule",
    name: "Drawing Schedule",
    category: "Applications",
    description: "Every drawing on a job: status counts, a discipline filter and a searchable table.",
    uses: ["data-table", "combobox", "status-pill"],
    libraries: ["TanStack Table", "Base UI"],
  },
  {
    slug: "studio-hero",
    name: "Studio Hero",
    category: "Websites",
    description: "An opening section: a line-by-line claim, two numbers that count up, and who it is for.",
    uses: ["split-statement", "number-ticker", "marquee"],
    libraries: ["motion"],
  },
  {
    slug: "pricing",
    name: "Pricing",
    category: "Websites",
    description: "Three ways to work together, priced in the visitor's currency.",
    uses: ["currency-switch", "number-ticker", "split-statement"],
    libraries: ["motion"],
  },
  {
    slug: "code-example",
    name: "Code Example",
    category: "Websites",
    description: "A feature explained beside the code that uses it, highlighted on the server.",
    uses: ["code-panel"],
    libraries: ["Shiki"],
  },
]

export const blockCategories: BlockCategory[] = ["Applications", "Websites"]

export const blockInstall = (slug: string) => `bunx shadcn@latest add ${site.registryNamespace}/${slug}`
