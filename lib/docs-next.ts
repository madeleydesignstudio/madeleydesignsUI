import type { Doc } from "./docs"
import { catalogue, site } from "./site"

// The rest of the catalogue: plain React and CSS, no extra libraries.

const updated = site.updated
const status = (slug: string) => catalogue.find((entry) => entry.slug === slug)?.status

export const nextDocs: Doc[] = [
  {
    slug: "rivet-grid",
    title: "Rivet Grid",
    section: "Motion",
    status: status("rivet-grid"),
    description: "A hairline grid whose 7px rivets lean toward the pointer, and sit still when motion is reduced.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "rivet-grid" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { RivetGrid } from "@/components/ui/rivet-grid"\n\n<RivetGrid columns={8} rows={4} label="Sheet">\n  <p>Move across the sheet.</p>\n</RivetGrid>`,
        },
      },
      {
        type: "props",
        component: "RivetGrid",
        rows: [
          { name: "columns", type: "number", default: "6", description: "Vertical rules." },
          { name: "rows", type: "number", default: "4", description: "Horizontal rules." },
          { name: "label", type: "string", description: "Names the pattern when it has no children. With children, the grid is decoration." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "The lines and rivets are hidden from assistive tech.",
          "Pass children for the content that should be read. Pass `label` only when the grid is the whole thing.",
        ],
        motion: [
          "Rivets move up to 8px toward the pointer, with a short ease back when it leaves.",
          "With reduced motion they stay on the intersections.",
          "No library. The movement is CSS.",
        ],
      },
    ],
  },
  {
    slug: "stepped-strip",
    title: "Stepped Strip",
    section: "Motion",
    status: status("stepped-strip"),
    description: "A row of red pixels that fills in steps, from a value you pass or from scroll.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "stepped-strip" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { SteppedStrip } from "@/components/ui/stepped-strip"\n\n<SteppedStrip label="Programme" steps={28} progress={0.45} />\n\n{/* Leave progress out and it fills as it scrolls. */}\n<SteppedStrip label="Programme" />`,
        },
      },
      {
        type: "props",
        component: "SteppedStrip",
        rows: [
          { name: "steps", type: "number", default: "24", description: "How many pixels." },
          { name: "progress", type: "number", description: "0 to 1. Omit it to follow scroll through the viewport." },
          { name: "label", type: "string", default: '"Progress"', description: "Name of the progress bar." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "A progress bar, with a value from 0 to the number of pixels.",
          "The squares themselves are hidden; the bar's name and value are what get read.",
        ],
        motion: [
          "Pixels snap on. There is no fade.",
          "With reduced motion the strip is already full.",
          "Scroll mode measures the window. It is empty near the bottom of the viewport and full once it has risen past centre.",
        ],
      },
    ],
  },
  {
    slug: "ruled-cells",
    title: "Ruled Cells",
    section: "Interface",
    status: status("ruled-cells"),
    description: "Equal cells that share their hairlines. One column on a phone, then two, three or four.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "ruled-cells" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { RuledCell, RuledCells } from "@/components/ui/ruled-cells"\n\n<RuledCells columns={3}>\n  <RuledCell>Shape</RuledCell>\n  <RuledCell>Build</RuledCell>\n  <RuledCell>Support</RuledCell>\n</RuledCells>`,
        },
      },
      {
        type: "props",
        component: "RuledCells",
        rows: [
          { name: "columns", type: "2 | 3 | 4", default: "3", description: "Columns from the md breakpoint. One column below it." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "A layout. Use headings inside the cells so the structure is in the content, not the grid.",
        ],
        motion: ["None.", "A server component: no JavaScript is sent."],
      },
    ],
  },
  {
    slug: "dialog-stack",
    title: "Dialog Stack",
    section: "Interface",
    status: status("dialog-stack"),
    description: "Steps stacked like sheets of paper. The front sheet is the only one you can use; the rest peek above it.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "dialog-stack" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { DialogSheet, DialogStack } from "@/components/ui/dialog-stack"\n\n<DialogStack index={step} label="Enquiry">\n  <DialogSheet title="Scope">A fixed-price sprint.</DialogSheet>\n  <DialogSheet title="Fee">£6,000 to start.</DialogSheet>\n  <DialogSheet title="Send">We reply within two working days.</DialogSheet>\n</DialogStack>`,
        },
      },
      {
        type: "props",
        component: "DialogStack",
        rows: [
          { name: "index", type: "number", description: "Required. The sheet in front, counting from 0." },
          { name: "label", type: "string", default: '"Steps"', description: "Names the group." },
        ],
      },
      {
        type: "props",
        component: "DialogSheet",
        rows: [
          { name: "title", type: "string", description: "Required. The sheet's heading." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "A group. A live region announces the step, including the sheet's title.",
          "Sheets behind the front one are inert, so they leave the tab order and the accessibility tree.",
          "Back and next are yours to provide. The stack does not move itself.",
        ],
        motion: ["None. Changing `index` swaps the front sheet in place.", "A server component: no JavaScript is sent."],
      },
    ],
  },
  {
    slug: "conversational-form",
    title: "Conversational Form",
    section: "Forms",
    status: status("conversational-form"),
    description: "One question on screen at a time, with every field still in a real form underneath.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "conversational-form" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { ConversationalForm } from "@/components/ui/conversational-form"\n\n<ConversationalForm\n  onSubmit={(values) => save(values)}\n  questions={[\n    {\n      name: "building",\n      label: "What are you building?",\n      required: true,\n      options: [\n        { value: "software", label: "Custom software" },\n        { value: "site", label: "A website" },\n      ],\n    },\n    { name: "email", label: "Where should we reply?", type: "email", required: true },\n  ]}\n/>`,
        },
      },
      {
        type: "props",
        component: "ConversationalForm",
        rows: [
          { name: "questions", type: "FormQuestion[]", description: "Required. `{ name, label, hint?, placeholder?, required?, type?, options? }`." },
          { name: "onSubmit", type: "(values) => void", description: "Called with a string for each question name." },
          { name: "onChange", type: "(values) => void", description: "Fires as the answers change, including empty ones." },
          { name: "step", type: "number", description: "The question in front, from 0. Leave it out and the form keeps its own place." },
          { name: "onStepChange", type: "(step: number) => void", description: "Fires when Next, Back or a failed send moves the question." },
          { name: "submitLabel", type: "string", default: '"Send"', description: "The last button." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "Each question is a fieldset with a legend. Choices are radios.",
          "The step count is a polite live region.",
          "Next checks the question in front of you. Send checks the ones you already passed and brings you back to the first problem.",
          "Without JavaScript every question is on the page and the form still submits.",
        ],
        motion: ["None. One question replaces the last.", "Focus moves to the next field only after you press Next or Back, not when the form first appears."],
      },
    ],
  },
  {
    slug: "dropzone",
    title: "Dropzone",
    section: "Forms",
    status: status("dropzone"),
    description: "Drop drawings and briefs, or choose them. You draw the progress; the component does not upload.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "dropzone" },
      {
        type: "note",
        text: "Installs nothing extra. `text-primary-text` comes from the [theme](/docs/theming).",
      },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { Dropzone } from "@/components/ui/dropzone"\n\n<Dropzone\n  label="Drop drawings or a brief"\n  accept=".pdf,.dwg"\n  files={files}\n  onFiles={(added) => upload(added)}\n  onRemove={(id) => remove(id)}\n/>`,
        },
      },
      {
        type: "props",
        component: "Dropzone",
        rows: [
          { name: "files", type: "DropFile[]", description: "`{ id, name, size, progress?, error? }`. `progress` is 0 to 1." },
          { name: "onFiles", type: "(files: File[]) => void", description: "The files just added." },
          { name: "onRemove", type: "(id: string) => void", description: "Shows a Remove button on each row." },
          { name: "accept", type: "string", description: "Passed to the file input." },
          { name: "multiple", type: "boolean", default: "true", description: "Allow more than one file." },
          { name: "label", type: "string", default: '"Drop files"', description: "The words on the zone. They label the input." },
          { name: "disabled", type: "boolean", default: "false", description: "Ignores drops and choice." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "The zone is a label around a file input, so click and keyboard open the chooser.",
          "Each file with a progress has its own progress bar, named with the file.",
          "Errors are written out. Remove is a button with a name.",
        ],
        motion: ["The bar eases to the new width. With reduced motion it jumps."],
      },
    ],
  },
  {
    slug: "gantt",
    title: "Gantt",
    section: "Data",
    status: status("gantt"),
    description: "Programme bars on a week grid. The row says the range; the bar repeats it.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "gantt" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { Gantt } from "@/components/ui/gantt"\n\n<Gantt\n  caption="Steel package"\n  today={4}\n  weeks={["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10"]}\n  tasks={[\n    { id: "survey", name: "Survey", start: 0, weeks: 2 },\n    { id: "design", name: "Design", start: 1, weeks: 4 },\n    { id: "steel", name: "Steelwork", start: 4, weeks: 5 },\n  ]}\n/>`,
        },
      },
      {
        type: "props",
        component: "Gantt",
        rows: [
          { name: "tasks", type: "GanttTask[]", description: "Required. `{ id, name, start, weeks }`. `start` is a week index from 0." },
          { name: "weeks", type: "string[]", description: "Column headings. Defaults to W1, W2, … far enough to cover every task." },
          { name: "today", type: "number", description: "The week to mark, counting from 0. Named in the caption for screen readers." },
          { name: "caption", type: "string", default: '"Programme"', description: "The table's caption." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "A real table. The task name is the row header, and the weeks it runs are written under it.",
          "The bars are hidden from assistive tech. They repeat the range, they don't replace it.",
          "Scrolls sideways on a narrow screen instead of squashing the weeks.",
        ],
        motion: ["None.", "A server component: no JavaScript is sent."],
      },
    ],
  },
  {
    slug: "contribution-graph",
    title: "Contribution Graph",
    section: "Data",
    status: status("contribution-graph"),
    description: "A stretch of days as squares, Monday to Sunday, darker red when the day was busier.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "contribution-graph" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { ContributionGraph } from "@/components/ui/contribution-graph"\n\n<ContributionGraph\n  label="Drawings issued in 2026"\n  days={[{ date: "2026-03-02", count: 4 }]}\n/>`,
        },
      },
      {
        type: "props",
        component: "ContributionGraph",
        rows: [
          { name: "days", type: "ContributionDay[]", description: "Required. `{ date, count }` with `date` as YYYY-MM-DD. Missing days in the span count as none." },
          { name: "label", type: "string", description: "Required. What the squares are of. The total is written beside it." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "The caption is the accessible summary: your label and the total.",
          "The squares are a picture of that total, with a tooltip on hover. They are hidden from assistive tech.",
          "Weeks start on Monday. The first column begins on the Monday of the earliest date.",
        ],
        motion: ["None.", "A server component: no JavaScript is sent."],
      },
    ],
  },
  {
    slug: "file-tree",
    title: "File Tree",
    section: "Code",
    status: status("file-tree"),
    description: "Folders and files in one tab stop. Arrows move, Right opens, Left closes.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "file-tree" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { FileTree } from "@/components/ui/file-tree"\n\n<FileTree\n  label="Project files"\n  value={path}\n  onValueChange={setPath}\n  nodes={[\n    { name: "drawings", children: [{ name: "S-101-slab.pdf" }] },\n    { name: "brief.md" },\n  ]}\n/>`,
        },
      },
      {
        type: "props",
        component: "FileTree",
        rows: [
          { name: "nodes", type: "FileNode[]", description: "Required. `{ name, children? }`. `children` makes a folder, even when the array is empty." },
          { name: "value", type: "string", description: "The selected path, with `/` between names." },
          { name: "defaultValue", type: "string", description: "The first selection when `value` is omitted." },
          { name: "onValueChange", type: "(path: string) => void", description: "Fires when the selection moves." },
          { name: "label", type: "string", default: '"Files"', description: "Names the tree." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "A tree. One tab stop, then the arrows. Home and End jump, Enter selects and opens a folder.",
          "Right opens a closed folder, or moves into it. Left closes an open folder, or moves to its parent.",
          "The selected row is `aria-selected`. Folders expose `aria-expanded`.",
          "A name should not contain `/`. That character is the path separator.",
        ],
        motion: ["The disclosure mark turns 90 degrees. With reduced motion it snaps."],
      },
    ],
  },
  {
    slug: "calc-readout",
    title: "Calc Readout",
    section: "Engineering",
    status: status("calc-readout"),
    description: "Inputs, a result with its unit, and a pass or fail written out beside a mark.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "calc-readout" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { CalcField, CalcReadout } from "@/components/ui/calc-readout"\n\n<CalcReadout label="Utilisation" value="0.82" check="pass" checkLabel="Limit 1.00">\n  <CalcField label="Design moment" unit="kNm" value={210} onChange={onMoment} />\n  <CalcField label="Capacity" unit="kNm" value={256} onChange={onCapacity} />\n</CalcReadout>`,
        },
      },
      {
        type: "props",
        component: "CalcReadout",
        rows: [
          { name: "label", type: "string", description: "Required. What the result is. Names the group." },
          { name: "value", type: "string", description: "Required. The result, already formatted." },
          { name: "unit", type: "string", description: "Written after the value, smaller." },
          { name: "check", type: '"pass" | "fail"', description: "Leave unset while there is nothing to judge." },
          { name: "checkLabel", type: "string", description: "The limit, in words, beside Pass or Fail." },
        ],
      },
      {
        type: "props",
        component: "CalcField",
        rows: [
          { name: "label", type: "string", description: "Required. Labels the number input." },
          { name: "unit", type: "string", description: "Sits inside the field, after the number." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "The result is a polite live region, so a new number is announced once.",
          "Pass and fail are words. The mark is decoration.",
          "Each input is a labelled number field. Any other input props pass through.",
        ],
        motion: ["None.", "A server component: no JavaScript is sent."],
      },
    ],
  },
  {
    slug: "measure-ruler",
    title: "Measure Ruler",
    section: "Engineering",
    status: status("measure-ruler"),
    description: "A graphic scale, and a dimension line with the length written on it.",
    updated,
    blocks: [
      { type: "preview" },
      { type: "install", item: "measure-ruler" },
      {
        type: "usage",
        sample: {
          file: "usage.tsx",
          lang: "tsx",
          code: `import { Dimension, MeasureRuler } from "@/components/ui/measure-ruler"\n\n<Dimension label="8.40 m" />\n<MeasureRuler length={10} unit="m" segments={5} />`,
        },
      },
      {
        type: "props",
        component: "MeasureRuler",
        rows: [
          { name: "length", type: "number", description: "Required. The length the bar stands for." },
          { name: "unit", type: "string", default: '"m"', description: "Written at the end of the bar." },
          { name: "segments", type: "number", default: "4", description: "Equal parts, alternating ink and empty." },
        ],
      },
      {
        type: "props",
        component: "Dimension",
        rows: [
          { name: "label", type: "string", description: "Required. The measured length, written on the line and read as its name." },
        ],
      },
      {
        type: "notes",
        accessibility: [
          "The scale bar is an image named with its ends, such as “Scale bar, 0 to 10 m”.",
          "The ticks and the printed numbers repeat that, so they are hidden.",
          "The dimension line is an image named with its label.",
        ],
        motion: ["None.", "A server component: no JavaScript is sent."],
      },
    ],
  },
]
