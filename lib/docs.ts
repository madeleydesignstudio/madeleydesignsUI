import { catalogue, site, type Status } from "@/lib/site"
import { libraryDocs } from "./docs-library"
import { nextDocs } from "./docs-next"

/*
 * Every docs page is a list of blocks. The page renders them as HTML and
 * /docs/{slug}.md renders the same blocks as Markdown, so people and agents
 * read the same words. Inline text supports `code` and [links](/path).
 */

export type CodeSample = { file?: string; lang: string; code: string }

export type Block =
  | { type: "h2"; text: string; id: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; sample: CodeSample }
  | { type: "note"; text: string }
  | {
      type: "steps"
      /** Optional first-step variants, shown as a Next.js / Astro / Vite switch. */
      frameworks?: { name: string; sample: CodeSample }[]
      steps: { title: string; text?: string; sample?: CodeSample }[]
    }
  | { type: "preview" }
  | { type: "install"; item: string }
  | { type: "usage"; sample: CodeSample }
  | {
      type: "props"
      component?: string
      rows: { name: string; type: string; default?: string; description: string }[]
    }
  | { type: "notes"; accessibility: string[]; motion: string[] }

export type Section = "Get started" | "Motion" | "Interface" | "Forms" | "Data" | "Code" | "Engineering"

export type Doc = {
  slug: string
  title: string
  section: Section
  description: string
  status?: Status
  updated: string
  blocks: Block[]
}

const updated = site.updated
const add = (name: string) => `bunx shadcn@latest add ${site.registryNamespace}/${name}`

const gettingStarted: Doc[] = [
  {
    slug: "introduction",
    title: "Introduction",
    section: "Get started",
    description:
      "Components for software that does real work. Ruled, accessible and quiet in motion, in our design system or yours.",
    updated,
    blocks: [
      {
        type: "p",
        text: "madeleydesignsUI is the kit we build our own software with: the pricing pipeline, the enquiry receipt and the drawing registers in the engineering tools we ship. We publish it so you can use it, and so you can see how we work.",
      },
      {
        type: "p",
        text: "It is not a package. Each component is a [shadcn](https://ui.shadcn.com) registry item: the CLI copies the source into your project and you own every line.",
      },
      { type: "h2", text: "How we build them", id: "principles" },
      {
        type: "list",
        items: [
          "Our look, your tokens. Every colour, radius and font is a CSS variable mapped to shadcn's tokens, so one file rethemes the lot.",
          "Motion with a job. Animation explains a change of state. Every component documents what it does with reduced motion, and does it.",
          "Accessible first. Keyboard paths, focus states and ARIA are written down on every page.",
          "Built on good libraries. Motion, dnd-kit, TanStack Table, Base UI and Shiki where they earn it; plain React and CSS where they do not. Each page says what it installs.",
        ],
      },
      { type: "h2", text: "Start here", id: "start" },
      {
        type: "p",
        text: "Read [Installation](/docs/installation) to add the registry, then pick a component. Using an agent? Point it at [/llms.txt](/llms.txt).",
      },
    ],
  },
  {
    slug: "installation",
    title: "Installation",
    section: "Get started",
    description:
      "Add madeleydesignsUI to any React project that uses Tailwind v4. The shadcn CLI does the wiring; you end up owning every file.",
    updated,
    blocks: [
      {
        type: "steps",
        frameworks: [
          {
            name: "Next.js",
            sample: { file: "terminal", lang: "bash", code: "$ bunx create-next-app@latest my-app\n$ cd my-app" },
          },
          {
            name: "Astro",
            sample: { file: "terminal", lang: "bash", code: "$ bun create astro@latest my-app\n$ cd my-app\n$ bunx astro add react tailwind" },
          },
          {
            name: "Vite",
            sample: { file: "terminal", lang: "bash", code: "$ bun create vite@latest my-app -- --template react-ts\n$ cd my-app\n$ bun add tailwindcss @tailwindcss/vite" },
          },
        ],
        steps: [
          { title: "Start a project", text: "Skip this if you already have a React project with Tailwind v4." },
          {
            title: "Set up shadcn",
            text: "Skip this if the project already has a `components.json`.",
            sample: { file: "terminal", lang: "bash", code: "$ bunx shadcn@latest init" },
          },
          {
            title: "Add the registry",
            text: "Tell the CLI where madeleydesignsUI lives.",
            sample: {
              file: "components.json",
              lang: "json",
              code: `{\n  "registries": {\n    "${site.registryNamespace}": "${site.url}/r/{name}.json"\n  }\n}`,
            },
          },
          {
            title: "Add the theme",
            text: "Cream, hairlines and studio red as CSS variables mapped to shadcn tokens. Leave it out to keep your own; see [Theming](/docs/theming).",
            sample: { file: "terminal", lang: "bash", code: `$ ${add("theme")}` },
          },
          {
            title: "Add a component",
            text: "Each component installs on its own, with the few tokens it needs.",
            sample: { file: "terminal", lang: "bash", code: `$ ${add("pipeline")}` },
          },
        ],
      },
      {
        type: "note",
        text: "Using an agent? Point it at `ui.madeleydesignstudio.com/llms.txt` and ask for the component by name.",
      },
    ],
  },
  {
    slug: "theming",
    title: "Theming",
    section: "Get started",
    description:
      "Components use shadcn's tokens plus four of our own. Keep our theme, or keep yours and set the four.",
    updated,
    blocks: [
      {
        type: "p",
        text: "Components style themselves with shadcn's semantic tokens: `background`, `foreground`, `card`, `muted-foreground`, `primary`, `border` and `ring`. If your project already has a shadcn theme, components take it on.",
      },
      { type: "h2", text: "Our extra tokens", id: "tokens" },
      {
        type: "p",
        text: "A few components need tokens shadcn does not have. Each component brings its own when you install it, light and dark, so nothing breaks. Change them to taste.",
      },
      {
        type: "list",
        items: [
          "`--rule`: the peach divider between rows. Defaults to `#ecaf91`.",
          "`--strong` and `--strong-foreground`: the ink block behind a total or result.",
          "`--primary-text`: red for text. Lighter in dark mode so small text keeps 4.5:1 contrast.",
        ],
      },
      { type: "h2", text: "The full theme", id: "theme" },
      {
        type: "p",
        text: "The theme item sets every token, light and dark. Fonts are Gabarito for words and JetBrains Mono for data; install them with Fontsource and import them in your CSS.",
      },
      { type: "code", sample: { file: "terminal", lang: "bash", code: `$ ${add("theme")}\n$ bun add @fontsource-variable/gabarito @fontsource-variable/jetbrains-mono` } },
      {
        type: "code",
        sample: {
          file: "globals.css",
          lang: "css",
          code: `@import "tailwindcss";\n@import "@fontsource-variable/gabarito";\n@import "@fontsource-variable/jetbrains-mono";`,
        },
      },
      { type: "h2", text: "Dark mode", id: "dark" },
      {
        type: "p",
        text: "Dark values sit under `.dark`, as shadcn expects. The cream sheet becomes forge-black `#2a2523`, sand cells become `#353535` and hairlines become cream at 14%. Red fills stay studio red.",
      },
    ],
  },
  {
    slug: "cli",
    title: "CLI",
    section: "Get started",
    description: "Everything goes through the shadcn CLI. These are the commands you will use.",
    updated,
    blocks: [
      { type: "h2", text: "Add", id: "add" },
      { type: "p", text: "Add one or more components by name. The CLI installs dependencies and merges tokens into your CSS." },
      { type: "code", sample: { file: "terminal", lang: "bash", code: `$ ${add("pipeline")} ${site.registryNamespace}/receipt-panel` } },
      { type: "h2", text: "Without the namespace", id: "url" },
      { type: "p", text: "Skip the `components.json` step and add by URL." },
      { type: "code", sample: { file: "terminal", lang: "bash", code: `$ bunx shadcn@latest add ${site.url}/r/pipeline.json` } },
      { type: "h2", text: "See what is there", id: "list" },
      { type: "p", text: "The registry index lists every item with its files and dependencies." },
      { type: "code", sample: { file: "terminal", lang: "bash", code: `$ curl ${site.url}/r/registry.json` } },
      { type: "h2", text: "Other package managers", id: "managers" },
      { type: "p", text: "Swap `bunx` for `npx`, `pnpm dlx` or `yarn dlx`. Every install block on a component page has the four." },
    ],
  },
  {
    slug: "agents",
    title: "Agents",
    section: "Get started",
    description:
      "Every component is a registry item and every page is Markdown, so Claude, Cursor or Codex can find, install and adapt a component without guessing.",
    updated,
    blocks: [
      { type: "h2", text: "What agents can read", id: "endpoints" },
      {
        type: "list",
        items: [
          "[/llms.txt](/llms.txt): an index of every page, with links to the Markdown.",
          "[/llms-full.txt](/llms-full.txt): every page in one file.",
          "`/docs/{page}.md`: any page as Markdown, for example [/docs/pipeline.md](/docs/pipeline.md).",
          "[/r/registry.json](/r/registry.json) and `/r/{name}.json`: the registry, with each file's source.",
        ],
      },
      { type: "h2", text: "A prompt that works", id: "prompt" },
      {
        type: "code",
        sample: {
          file: "prompt",
          lang: "text",
          code: `Read ${site.url}/llms.txt. Add the madeleydesignsUI Pipeline\nto this project with the shadcn CLI and show the steps\nShape, Build and Support with Build as the current step.`,
        },
      },
      { type: "h2", text: "Copy page", id: "copy-page" },
      {
        type: "p",
        text: "The Copy page button on every docs page copies the Markdown, or opens it in Claude or ChatGPT with the page attached.",
      },
    ],
  },
]

const status = (slug: string) => catalogue.find((entry) => entry.slug === slug)?.status

const components: Doc[] = [
  {
    slug: "pixel-wipe",
    title: "Pixel Wipe",
    section: "Motion",
    status: status("pixel-wipe"),
    description:
      "A page or section transition in stepped red tiles. The tiles sweep in on a diagonal, hold for a beat while you swap the content, then clear.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "pixel-wipe" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `const [slide, setSlide] = useState(0)\nconst [trigger, setTrigger] = useState(0)\n\n<div className="relative">\n  <Slide index={slide} />\n  <PixelWipe\n    trigger={trigger}\n    onCovered={() => setSlide((s) => s + 1)}\n  />\n</div>\n<button onClick={() => setTrigger((t) => t + 1)}>Next</button>`,
        },
      },
      {
        type: "props",
        rows: [
          { name: "trigger", type: "unknown", description: "Change it to play the wipe. The first render never plays." },
          { name: "onCovered", type: "() => void", description: "Fires while the tiles fully cover the area. Swap content here." },
          { name: "onDone", type: "() => void", description: "Fires after the last tile clears." },
          { name: "duration", type: "number", default: "700", description: "Whole wipe in milliseconds, cover and clear." },
          { name: "columns", type: "number", default: "12", description: "Tiles across." },
          { name: "rows", type: "number", default: "8", description: "Tiles down." },
          { name: "fixed", type: "boolean", default: "false", description: "Cover the viewport instead of the nearest positioned parent." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "The tiles are `aria-hidden` and ignore the pointer; focus never moves.",
          "Move focus to the new content yourself in `onCovered` when the wipe changes the page.",
        ],
        motion: [
          "Tiles step through peach, coral and red in 700ms, in eight steps.",
          "With reduced motion there are no tiles: `onCovered` and `onDone` fire at once.",
          "Pure CSS keyframes. No Motion or GSAP.",
        ],
      },
    ],
  },
  {
    slug: "ruled-reveal",
    title: "Ruled Reveal",
    section: "Motion",
    status: status("ruled-reveal"),
    description:
      "Hairlines draw across, then the cells fill in, when a block scrolls into view. Server-rendered content is never hidden.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "ruled-reveal" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `<RuledReveal>\n  <RuledRevealCell index={0}>Reply in two working days</RuledRevealCell>\n  <RuledRevealCell index={1}>A fixed price, agreed first</RuledRevealCell>\n  <RuledRevealCell index={2}>Your code from day one</RuledRevealCell>\n</RuledReveal>`,
        },
      },
      {
        type: "props",
        component: "RuledReveal",
        rows: [
          { name: "playOnMount", type: "boolean", default: "false", description: "Play even if the block is on screen when it mounts." },
          { name: "stagger", type: "number", default: "80", description: "Milliseconds between one cell and the next." },
        ],
      },
      {
        type: "props",
        component: "RuledRevealCell",
        rows: [{ name: "index", type: "number", default: "0", description: "Position in the row. Sets the stagger; the first cell has no left rule." }],
      },
      {
        type: "notes",
        accessibility: [
          "Nothing is hidden without JavaScript, or when the block is already on screen.",
          "Content is in the DOM from the start, so screen readers never wait for the animation.",
        ],
        motion: [
          "Rules draw in 400ms; cells fade up 4px with an 80ms stagger.",
          "With reduced motion nothing moves and nothing is hidden.",
          "IntersectionObserver and CSS transitions. No Motion or GSAP.",
        ],
      },
    ],
  },
  {
    slug: "pipeline",
    title: "Pipeline",
    section: "Interface",
    status: status("pipeline"),
    description:
      "A step track for processes with a clear order: Shape, Build, Support, or any steps you pass it. The current step is red; done steps keep a red rule; the rest wait on a hairline.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "pipeline" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { Pipeline, PipelineStep } from "@/components/ui/pipeline"\n\n<Pipeline current="build">\n  <PipelineStep id="shape" title="Shape" duration="2 weeks" />\n  <PipelineStep id="build" title="Build" duration="3–16 weeks" />\n  <PipelineStep id="support" title="Support" duration="monthly" />\n</Pipeline>`,
        },
      },
      {
        type: "props",
        component: "Pipeline",
        rows: [
          { name: "current", type: "string", default: "first step", description: "Id of the step in progress." },
          { name: "orientation", type: '"horizontal" | "vertical"', default: '"horizontal"', description: "Stacks vertically below 768px either way." },
          { name: "animate", type: "boolean", default: "true", description: "Draws the red rule to the current step. Off with reduced motion." },
          { name: "onStepClick", type: "(id: string) => void", default: "undefined", description: "Makes done steps buttons, for flows that let you go back." },
        ],
      },
      {
        type: "props",
        component: "PipelineStep",
        rows: [
          { name: "id", type: "string", description: "Required. Matched against `current`." },
          { name: "title", type: "ReactNode", description: "Required. The step name." },
          { name: "duration", type: "ReactNode", description: "A short mono note beside the title." },
          { name: "children", type: "ReactNode", description: "A line or two under the title." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          'Rendered as an ordered list; the current step has `aria-current="step"`.',
          "Each step also says Done, In progress or Next to screen readers.",
          "Done steps become buttons only when `onStepClick` is set.",
          "Colour is never the only signal: the current title is also bold.",
        ],
        motion: [
          "The rule draws in 400ms with ease-out when the current step changes.",
          "With reduced motion it jumps to the new step. Nothing else moves.",
          "CSS only. No Motion or GSAP.",
        ],
      },
    ],
  },
  {
    slug: "receipt-panel",
    title: "Receipt Panel",
    section: "Interface",
    status: status("receipt-panel"),
    description:
      "A live summary beside a form. Rows fill in as people answer, each can jump back to its question, and the estimate updates in place.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "receipt-panel" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `<ReceiptPanel title="Your project">\n  <ReceiptRows>\n    <ReceiptRow label="Name" value={name} onEdit={() => goTo("name")} />\n    <ReceiptRow label="Building" value={type} onEdit={() => goTo("type")} />\n  </ReceiptRows>\n  <ReceiptTotal label="Rough estimate" value="£20k–£40k" />\n</ReceiptPanel>`,
        },
      },
      {
        type: "props",
        component: "ReceiptRow",
        rows: [
          { name: "label", type: "ReactNode", description: "Required. What the row is." },
          { name: "value", type: "ReactNode", description: "The answer. Empty shows the placeholder." },
          { name: "placeholder", type: "ReactNode", default: '"Not yet"', description: "Shown, muted, until there is a value." },
          { name: "onEdit", type: "() => void", description: "Adds a Change button that jumps back to the question." },
          { name: "editLabel", type: "string", default: '"Change"', description: "Text for that button." },
        ],
      },
      {
        type: "props",
        component: "ReceiptTotal",
        rows: [
          { name: "label", type: "ReactNode", description: "Required. For example Rough estimate." },
          { name: "value", type: "ReactNode", description: "Required. The figure, in tabular numbers." },
          { name: "note", type: "ReactNode", description: "Small print under the figure." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "Rows are a description list (`dl`, `dt`, `dd`).",
          "The total is a polite live region, so a new estimate is announced once.",
          "Each Change button names its row for screen readers.",
        ],
        motion: [
          "A changed row flashes cream for 700ms so the eye finds it.",
          "With reduced motion the flash is instant.",
          "CSS only. No Motion or GSAP.",
        ],
      },
    ],
  },
  {
    slug: "currency-switch",
    title: "Currency Switch",
    section: "Interface",
    status: status("currency-switch"),
    description:
      "GBP, USD and EUR as a segmented control, with a hook that picks the visitor's currency from your server or their browser. A choice they make always wins.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "currency-switch" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `const [currency, setCurrency] = useDetectedCurrency({ endpoint: "/api/region" })\n\n<CurrencySwitch value={currency} onValueChange={setCurrency} />\n<p>from {prices[currency]}</p>`,
        },
      },
      {
        type: "props",
        component: "CurrencySwitch",
        rows: [
          { name: "value", type: "string", description: "Required. The selected currency code." },
          { name: "onValueChange", type: "(currency: string) => void", description: "Required. Called with the new code." },
          { name: "currencies", type: "string[]", default: '["gbp", "usd", "eur"]', description: "Codes to offer, in order." },
          { name: "label", type: "string", default: '"Currency"', description: "Accessible name for the group." },
        ],
      },
      {
        type: "props",
        component: "useDetectedCurrency",
        rows: [
          { name: "endpoint", type: "string", description: 'A URL that returns `{ "country": "GB" }`. Without it, the browser\'s language region is used.' },
          { name: "fallback", type: "string", default: '"gbp"', description: "Used when the country has no match." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "A radio group: Tab reaches the selected currency, arrow keys move and select.",
          "The selected state is `aria-checked`, not colour alone.",
        ],
        motion: ["Colour changes in 150ms. Nothing moves.", "No dependencies."],
      },
    ],
  },
  {
    slug: "drawing-register",
    title: "Drawing Register",
    section: "Engineering",
    status: status("drawing-register"),
    description:
      "Drawing numbers, revisions, status and issue dates at a glance. A plain table, so it sorts, copies and prints like one.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "drawing-register" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `<DrawingRegister\n  caption="Riverside Library, structural"\n  drawings={[\n    { number: "S-101", title: "Ground floor slab", revision: "C02", status: "issued", issued: "2026-11-24" },\n    { number: "S-102", title: "First floor framing", revision: "P04", status: "for-comment" },\n  ]}\n/>`,
        },
      },
      {
        type: "props",
        component: "DrawingRegister",
        rows: [
          { name: "drawings", type: "Drawing[]", description: "Required. Number, title, revision, status and an optional ISO issue date." },
          { name: "caption", type: "string", default: '"Drawing register"', description: "The table's name for screen readers." },
          { name: "showCaption", type: "boolean", default: "false", description: "Show the caption above the table too." },
        ],
      },
      {
        type: "props",
        component: "Drawing.status",
        rows: [
          { name: "issued", type: "ink", description: "Issued and current." },
          { name: "for-construction", type: "ink", description: "Issued for construction." },
          { name: "for-comment", type: "red", description: "Waiting on comments." },
          { name: "overdue", type: "red", description: "Late. Needs someone." },
          { name: "superseded", type: "struck", description: "Replaced by a later revision." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "A real table: a caption, column headers and the drawing number as the row header.",
          "Status is written out, not just coloured.",
          "Scrolls sideways on narrow screens instead of squashing.",
        ],
        motion: ["None. A register should sit still.", "A server component: no JavaScript is sent."],
      },
    ],
  },
]

export const docSections: Section[] = ["Get started", "Motion", "Interface", "Forms", "Data", "Code", "Engineering"]

// Sorted by section so Previous and Next follow the sidebar.
export const docs: Doc[] = [...gettingStarted, ...components, ...libraryDocs, ...nextDocs].sort(
  (a, b) => docSections.indexOf(a.section) - docSections.indexOf(b.section)
)

export function getDoc(slug: string) {
  return docs.find((doc) => doc.slug === slug)
}

export function neighbours(slug: string) {
  const index = docs.findIndex((doc) => doc.slug === slug)
  return { previous: docs[index - 1], next: docs[index + 1] }
}

/** Headings for the "On this page" rail. */
export function outline(doc: Doc) {
  const items: { id: string; text: string }[] = []
  for (const block of doc.blocks) {
    if (block.type === "h2") items.push({ id: block.id, text: block.text })
    if (block.type === "preview") items.push({ id: "preview", text: "Preview" })
    if (block.type === "install") items.push({ id: "install", text: "Install" })
    if (block.type === "usage") items.push({ id: "usage", text: "Usage" })
    if (block.type === "props" && !items.some((item) => item.id === "props"))
      items.push({ id: "props", text: "Props" })
    if (block.type === "notes") {
      items.push({ id: "accessibility", text: "Accessibility" })
      items.push({ id: "motion", text: "Motion" })
    }
    if (block.type === "steps")
      block.steps.forEach((step, index) =>
        items.push({ id: `step-${index + 1}`, text: step.title })
      )
  }
  return items
}
