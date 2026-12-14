"use client"

import { useState } from "react"

import { DialogSheet, DialogStack } from "@/registry/madeleydesigns/dialog-stack/dialog-stack"

const titles = ["Scope", "Fee", "Send"]

export default function DialogStackDemo() {
  const [index, setIndex] = useState(1)
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <DialogStack index={index} label="Enquiry">
        <DialogSheet title="Scope">
          <p className="m-0 text-sm text-muted-foreground">A fixed-price sprint to find the risky part of the build.</p>
        </DialogSheet>
        <DialogSheet title="Fee">
          <p className="m-0 text-sm text-muted-foreground">£6,000 to start. The rest is priced once the scope is agreed.</p>
        </DialogSheet>
        <DialogSheet title="Send">
          <p className="m-0 text-sm text-muted-foreground">We reply within two working days, with a date for a call.</p>
        </DialogSheet>
      </DialogStack>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={index === 0}
          onClick={() => setIndex((value) => value - 1)}
          className="cursor-pointer rounded-md border border-border bg-card px-3 py-1.5 text-sm font-medium hover:border-foreground disabled:cursor-default disabled:opacity-40"
        >
          Back a sheet
        </button>
        <button
          type="button"
          disabled={index === titles.length - 1}
          onClick={() => setIndex((value) => value + 1)}
          className="cursor-pointer rounded-md bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:bg-primary-deep disabled:cursor-default disabled:opacity-40"
        >
          Next sheet
        </button>
      </div>
    </div>
  )
}
