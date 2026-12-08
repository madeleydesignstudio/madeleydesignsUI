import type { Doc } from "./docs"
import { catalogue, site } from "./site"

// Docs for the components built on motion, dnd-kit, TanStack Table,
// Base UI and Shiki. Same block structure as lib/docs.ts.

const updated = site.updated
const status = (slug: string) => catalogue.find((entry) => entry.slug === slug)?.status
const needs = (packages: string) =>
  ({ type: "note", text: `Installs ${packages} for you. The CLI adds it to your package.json.` }) as const

export const libraryDocs: Doc[] = [
  {
    slug: "split-statement",
    title: "Split Statement",
    section: "Motion",
    status: status("split-statement"),
    description:
      "A headline revealed line by line, each line rising out of its own mask. You choose the line breaks, so they hold at every width.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "split-statement" },
      needs("`motion`"),
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { SplitStatement } from "@/components/ui/split-statement"\n\n<SplitStatement\n  as="h1"\n  lines={["We build the software", "that runs the work", "behind the work."]}\n/>`,
        },
      },
      {
        type: "props",
        component: "SplitStatement",
        rows: [
          { name: "lines", type: "string[]", description: "Required. One string per line." },
          { name: "as", type: '"h1" | "h2" | "h3" | "p"', default: '"h2"', description: "The element the statement renders as." },
          { name: "stagger", type: "number", default: "0.08", description: "Seconds between lines." },
          { name: "duration", type: "number", default: "0.7", description: "Seconds per line." },
          { name: "onView", type: "boolean", default: "true", description: "Play when half the statement is on screen. Off plays on mount." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "The heading's accessible text is the whole sentence, read once.",
          "The moving lines are `aria-hidden` decoration.",
        ],
        motion: [
          "Each line rises 105% over 700ms on an ease-out, 80ms apart.",
          "With reduced motion the statement is simply there.",
          "Plays once. Scrolling back does not replay it.",
        ],
      },
    ],
  },
  {
    slug: "number-ticker",
    title: "Number Ticker",
    section: "Motion",
    status: status("number-ticker"),
    description:
      "Counts up to a value in tabular figures, so the digits do not jitter. Formats with Intl, so currency and compact numbers come free.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "number-ticker" },
      needs("`motion`"),
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { NumberTicker } from "@/components/ui/number-ticker"\n\n<NumberTicker value={48} />\n<NumberTicker\n  value={1240000}\n  format={{ style: "currency", currency: "GBP", notation: "compact" }}\n/>`,
        },
      },
      {
        type: "props",
        component: "NumberTicker",
        rows: [
          { name: "value", type: "number", description: "Required. The number to land on." },
          { name: "from", type: "number", default: "0", description: "Where the count starts." },
          { name: "duration", type: "number", default: "1.2", description: "Seconds." },
          { name: "format", type: "Intl.NumberFormatOptions", description: "Currency, percent, compact and so on." },
          { name: "locale", type: "string", default: '"en-GB"', description: "Locale for the formatter." },
          { name: "startOnView", type: "boolean", default: "true", description: "Wait until the number is on screen." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "Screen readers hear the final value once, never the count.",
          "Without JavaScript the final value shows.",
        ],
        motion: [
          "Counts over 1.2s with a strong ease-out, so it settles rather than stops.",
          "With reduced motion the final value shows straight away.",
          "Writes digits straight to the DOM, so React does not re-render each frame.",
        ],
      },
    ],
  },
  {
    slug: "marquee",
    title: "Marquee",
    section: "Motion",
    status: status("marquee"),
    description:
      "A slow horizontal loop of names, sectors or facts, divided by hairlines. Pauses when you hover or tab into it.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "marquee" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { Marquee } from "@/components/ui/marquee"\n\n<Marquee label="Who we build for" duration={30}>\n  <span>Structural engineers</span>\n  <span>Architects</span>\n  <span>Fabricators</span>\n</Marquee>`,
        },
      },
      {
        type: "props",
        component: "Marquee",
        rows: [
          { name: "duration", type: "number", default: "40", description: "Seconds for one full loop." },
          { name: "reverse", type: "boolean", default: "false", description: "Run right to left." },
          { name: "pauseOnHover", type: "boolean", default: "true", description: "Also pauses when something inside has focus." },
          { name: "fade", type: "boolean", default: "true", description: "Fade both edges into the background." },
          { name: "label", type: "string", description: "Names the region for screen readers." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "A list: each item is read once; the copy that closes the loop is hidden.",
          "Pauses on hover and on focus, so links inside can be used.",
        ],
        motion: [
          "Pure CSS: one transform animation, no JavaScript.",
          "With reduced motion the track stands still.",
        ],
      },
    ],
  },
  {
    slug: "status-pill",
    title: "Status Pill",
    section: "Interface",
    status: status("status-pill"),
    description:
      "A forge-black pill with a coloured dot for the state of a thing: live, new, waiting, blocked, archived. The words carry the meaning; the dot backs them up.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "status-pill" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { StatusPill } from "@/components/ui/status-pill"\n\n<StatusPill tone="ok" pulse>live</StatusPill>\n<StatusPill tone="waiting">waiting on client</StatusPill>`,
        },
      },
      {
        type: "props",
        component: "StatusPill",
        rows: [
          { name: "tone", type: '"ok" | "new" | "waiting" | "blocked" | "off"', default: '"ok"', description: "The dot's colour." },
          { name: "pulse", type: "boolean", default: "false", description: "A slow ping on the dot, for something live." },
        ],
      },
      {
        type: "notes",
        accessibility: ["The state is always written out. Colour is never the only signal.", "The dot is decoration and hidden."],
        motion: ["The pulse is the only motion, and only with `pulse`.", "Off with reduced motion."],
      },
    ],
  },
  {
    slug: "combobox",
    title: "Combobox",
    section: "Forms",
    status: status("combobox"),
    description:
      "A searchable select built on Base UI. Type to filter, arrows to move, Enter to pick. Values in and out are plain strings.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "combobox" },
      needs("`@base-ui/react`"),
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { Combobox } from "@/components/ui/combobox"\n\nconst [section, setSection] = useState<string | null>(null)\n\n<Combobox\n  label="Beam section"\n  value={section}\n  onValueChange={setSection}\n  options={[\n    { value: "ub-254", label: "UB 254 × 146 × 31", hint: "S355" },\n    { value: "ub-305", label: "UB 305 × 165 × 40", hint: "S355" },\n  ]}\n/>`,
        },
      },
      {
        type: "props",
        component: "Combobox",
        rows: [
          { name: "options", type: "ComboboxOption[]", description: "Required. `{ value, label, hint?, disabled? }`." },
          { name: "label", type: "string", description: "Required. The visible label." },
          { name: "value", type: "string | null", description: "Controlled value." },
          { name: "defaultValue", type: "string | null", description: "Starting value when uncontrolled." },
          { name: "onValueChange", type: "(value: string | null) => void", description: "Called with the picked value, or null when cleared." },
          { name: "placeholder", type: "string", default: '"Search"', description: "Shown in the empty input." },
          { name: "emptyText", type: "string", default: '"Nothing matches."', description: "Shown when the filter finds nothing." },
          { name: "name", type: "string", description: "Submits the value with a form." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "Base UI's combobox pattern: the input owns focus and announces the highlighted option.",
          "The empty message is a live region.",
          "The selected option is marked with a tick and weight, not colour alone.",
        ],
        motion: ["The list fades and scales in over 150ms.", "Instant with reduced motion."],
      },
    ],
  },
  {
    slug: "kanban",
    title: "Kanban",
    section: "Data",
    status: status("kanban"),
    description:
      "Columns of cards you can drag between, built on dnd-kit. Works with a mouse, a finger or the keyboard, and says what happened out loud.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "kanban" },
      needs("`@dnd-kit/core`, `@dnd-kit/sortable` and `@dnd-kit/utilities`"),
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { Kanban } from "@/components/ui/kanban"\n\nconst [items, setItems] = useState([\n  { id: "t1", column: "shape", title: "Map the approval flow" },\n  { id: "t2", column: "build", title: "Calc sheet export" },\n])\n\n<Kanban\n  columns={[\n    { id: "shape", title: "Shape" },\n    { id: "build", title: "Build" },\n  ]}\n  items={items}\n  onItemsChange={setItems}\n/>`,
        },
      },
      {
        type: "props",
        component: "Kanban",
        rows: [
          { name: "columns", type: "{ id, title }[]", description: "Required. In order, left to right." },
          { name: "items", type: "T extends { id, column, title }", description: "Required. Order in the array is order in the column." },
          { name: "onItemsChange", type: "(items: T[]) => void", description: "Required. Called with the new order after every move." },
          { name: "renderCard", type: "(item: T) => ReactNode", description: "Extra content under each card's title." },
          { name: "label", type: "string", default: '"Board"', description: "Names the board for screen readers." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "Each card has a handle button: Space to lift, arrows to move, Space to drop, Escape to cancel.",
          "Every pick-up, move and drop is announced with the card, its position and its column.",
          "Columns are headings with a count, so the board can be skimmed by heading.",
        ],
        motion: [
          "Cards make room as you drag. The lifted card tilts one degree.",
          "With reduced motion the tilt is off.",
          "The drop settles in 180ms.",
        ],
      },
    ],
  },
  {
    slug: "data-table",
    title: "Data Table",
    section: "Data",
    status: status("data-table"),
    description:
      "A ruled table on TanStack Table: sortable headers, search across every column and plain pages. It stays a real table, so it copies and prints.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "data-table" },
      needs("`@tanstack/react-table`"),
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { DataTable, dataTableColumns } from "@/components/ui/data-table"\n\ntype Drawing = { number: string; title: string; revision: string }\n\nconst col = dataTableColumns<Drawing>()\nconst columns = col.columns([\n  col.accessor("number", { header: "Drawing", meta: { mono: true } }),\n  col.accessor("title", { header: "Title" }),\n  col.accessor("revision", { header: "Rev" }),\n])\n\n<DataTable caption="Drawing schedule" columns={columns} data={drawings} />`,
        },
      },
      {
        type: "props",
        component: "DataTable",
        rows: [
          { name: "columns", type: "ColumnDef[]", description: "Required. Build them with `dataTableColumns<Row>()` so cells are typed." },
          { name: "data", type: "T[]", description: "Required. Keep it stable with state or `useMemo`." },
          { name: "caption", type: "string", description: "Required. Names the table." },
          { name: "showCaption", type: "boolean", default: "false", description: "Show the caption above the table." },
          { name: "searchable", type: "boolean", default: "true", description: "A search box that filters every column." },
          { name: "pageSize", type: "number", default: "8", description: "Rows per page. Pages hide when there is only one." },
          { name: "emptyText", type: "string", default: '"No rows match."', description: "Shown when the search finds nothing." },
        ],
      },
      {
        type: "props",
        component: "column meta",
        rows: [
          { name: "mono", type: "boolean", description: "Set the column in JetBrains Mono, for codes and references." },
          { name: "align", type: '"left" | "right"', description: "Right-align numbers and dates, with tabular figures." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "A real table with a caption and column headers.",
          "Sort buttons sit in the headers and set `aria-sort`.",
          "The row count is announced as you search.",
        ],
        motion: ["None beyond a row hover tint.", "Sorting and paging are instant."],
      },
    ],
  },
  {
    slug: "code-panel",
    title: "Code Panel",
    section: "Code",
    status: status("code-panel"),
    description:
      "Forge-black code with file tabs, marked lines and copy. Highlighted on the server by Shiki, so no grammar or highlighter reaches the browser.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "code-panel" },
      needs("`shiki` and `@shikijs/langs`"),
      {
        type: "usage",
        sample: {
          file: "page.tsx",
          lang: "tsx",
          code: `import { CodePanel } from "@/components/ui/code-panel"\n\n// A server component: await it in a page or layout.\n<CodePanel\n  files={[\n    { name: "beam.ts", lang: "ts", code: source, highlight: [5, 6] },\n    { name: "components.json", lang: "json", code: config },\n  ]}\n/>`,
        },
      },
      {
        type: "p",
        text: "Colours come from CSS variables such as `--shiki-token-keyword`. Set them on any parent to retheme the code without touching the component. It uses Shiki's JavaScript regex engine, so it runs on Cloudflare Workers and other edge runtimes without WebAssembly.",
      },
      {
        type: "props",
        component: "CodePanel",
        rows: [
          { name: "files", type: "CodeFile[]", description: "Required. `{ name, lang, code, highlight? }`; one tab each." },
          { name: "lineNumbers", type: "boolean", default: "true", description: "Number the lines." },
        ],
      },
      {
        type: "props",
        component: "CodeFile.lang",
        rows: [
          { name: "tsx, ts, jsx, js", type: "bundled", description: "TypeScript and JavaScript, with JSX." },
          { name: "json, css, html, md", type: "bundled", description: "Config, styles and markup." },
          { name: "bash, python, sql", type: "bundled", description: "Scripts and queries. Add others in the `LANGS` map." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "File tabs are a tablist; the code is a focusable tab panel, so it scrolls with the keyboard.",
          "Marked lines have a red edge as well as a tint.",
          "Copy says Copied, in words and to screen readers.",
        ],
        motion: ["None.", "Highlighting happens before the page is sent."],
      },
    ],
  },
]
