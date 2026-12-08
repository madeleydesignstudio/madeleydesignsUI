"use client"

import { useState } from "react"

import { PixelWipe } from "@/registry/madeleydesigns/pixel-wipe/pixel-wipe"

const slides = [
  { title: "Shape", text: "A fixed-price sprint to scope the risky part." },
  { title: "Build", text: "Paid in milestones as working software lands." },
  { title: "Support", text: "Hosting, fixes and small improvements." },
]

export default function PixelWipeDemo() {
  const [slide, setSlide] = useState(0)
  const [trigger, setTrigger] = useState(0)
  const current = slides[slide]

  return (
    <div className="flex w-full max-w-[560px] flex-col gap-4">
      <div className="relative flex aspect-[3/2] flex-col justify-end gap-2 overflow-hidden border border-border bg-background p-8">
        <span className="font-mono text-xs text-muted-foreground">
          {slide + 1} / {slides.length}
        </span>
        <h3 className="m-0 text-5xl leading-none font-bold tracking-[-0.03em]">
          {current.title}
        </h3>
        <p className="m-0 text-base">{current.text}</p>
        <PixelWipe
          trigger={trigger}
          onCovered={() => setSlide((value) => (value + 1) % slides.length)}
        />
      </div>
      <button
        type="button"
        onClick={() => setTrigger((value) => value + 1)}
        className="w-fit cursor-pointer rounded-md bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary-deep"
      >
        Play the wipe
      </button>
    </div>
  )
}
