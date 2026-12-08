import { CodePanel } from "@/components/ui/code-panel"

const install = `bunx shadcn@latest add @madeleydesigns/kanban`

const usage = `import { Kanban } from "@/components/ui/kanban"

export function Board({ tasks, onMove }: BoardProps) {
  return (
    <Kanban
      label="Project board"
      columns={[
        { id: "shape", title: "Shape" },
        { id: "build", title: "Build" },
        { id: "done", title: "Done" },
      ]}
      items={tasks}
      onItemsChange={onMove}
    />
  )
}`

/** A feature explained next to the code that uses it. Server-rendered. */
export async function CodeExample() {
  return (
    <section aria-labelledby="code-example-title" className="grid w-full gap-10 bg-background p-6 md:p-12 lg:grid-cols-[1fr_1.3fr] lg:items-center">
      <div className="flex flex-col gap-5">
        <p className="m-0 font-mono text-xs text-muted-foreground">03 / OWN THE CODE</p>
        <h2 id="code-example-title" className="m-0 text-[clamp(2rem,4vw,3rem)] leading-[1] font-bold tracking-[-0.03em]">
          One command. Then it is yours.
        </h2>
        <p className="m-0 max-w-[40ch] text-lg leading-relaxed">
          The CLI copies the source into your project. No package to update, no wrapper to fight. Change any line.
        </p>
        <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px]">
          {["Typed props and plain HTML underneath", "Keyboard paths written down", "Motion that switches off"].map((point) => (
            <li key={point} className="relative pl-4">
              <span aria-hidden="true" className="absolute top-[0.55em] left-0 size-1.5 bg-primary" />
              {point}
            </li>
          ))}
        </ul>
      </div>
      <CodePanel
        files={[
          { name: "board.tsx", lang: "tsx", code: usage, highlight: [5, 6] },
          { name: "terminal", lang: "bash", code: install, highlight: [] },
        ]}
      />
    </section>
  )
}
