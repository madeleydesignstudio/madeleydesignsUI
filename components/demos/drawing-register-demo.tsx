import { DrawingRegister } from "@/registry/madeleydesigns/drawing-register/drawing-register"

export default function DrawingRegisterDemo() {
  return (
    <div className="w-full max-w-[760px]">
      <DrawingRegister
        caption="Riverside Library, structural drawings"
        drawings={[
          { number: "S-101", title: "Ground floor slab", revision: "C02", status: "issued", issued: "2026-11-24" },
          { number: "S-102", title: "First floor framing", revision: "P04", status: "for-comment" },
          { number: "S-201", title: "Roof steelwork", revision: "C01", status: "for-construction", issued: "2026-11-30" },
          { number: "S-310", title: "Stair details", revision: "P01", status: "overdue" },
          { number: "S-090", title: "General notes", revision: "C01", status: "superseded", issued: "2026-10-02" },
        ]}
      />
    </div>
  )
}
