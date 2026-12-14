"use client"

import { RivetGrid } from "@/registry/madeleydesigns/rivet-grid/rivet-grid"

export default function RivetGridDemo() {
  return (
    <RivetGrid columns={8} rows={4} label="Rivet grid" className="h-64 w-full">
      <div className="flex h-64 items-center justify-center">
        <p className="m-0 max-w-[16rem] text-center text-lg font-medium">Move across the sheet. The rivets follow.</p>
      </div>
    </RivetGrid>
  )
}
