import { CodePanel } from "@/registry/madeleydesigns/code-panel/code-panel"

const beam = `import { check } from "./eurocode"

// Simply supported steel beam, UDL.
export function bendingCheck(span: number, load: number, section: Section) {
  const moment = (load * span ** 2) / 8 // kNm
  const capacity = (section.wpl * section.fy) / 1e6 // kNm
  return check("Bending", moment, capacity)
}`

const config = `{
  "registries": {
    "@madeleydesigns": "https://ui.madeleydesignstudio.com/r/{name}.json"
  }
}`

export default async function CodePanelDemo() {
  return (
    <CodePanel
      className="w-full max-w-[760px]"
      files={[
        { name: "beam.ts", lang: "ts", code: beam, highlight: [5, 6] },
        { name: "components.json", lang: "json", code: config },
      ]}
    />
  )
}
