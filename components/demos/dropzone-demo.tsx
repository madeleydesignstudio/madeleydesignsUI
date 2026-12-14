"use client"

import { useEffect, useRef, useState } from "react"

import { Dropzone, type DropFile } from "@/registry/madeleydesigns/dropzone/dropzone"

export default function DropzoneDemo() {
  const [files, setFiles] = useState<DropFile[]>([])
  const timers = useRef<number[]>([])

  useEffect(() => () => timers.current.forEach((timer) => window.clearInterval(timer)), [])

  function add(incoming: File[]) {
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const next = incoming.map((file) => ({
      id: crypto.randomUUID(),
      name: file.name,
      size: file.size,
      progress: quiet ? 1 : 0,
    }))
    setFiles((current) => [...current, ...next])
    if (quiet) return
    for (const item of next) {
      const timer = window.setInterval(() => {
        setFiles((current) =>
          current.map((file) => {
            if (file.id !== item.id || file.progress === undefined) return file
            const progress = Math.min(1, file.progress + 0.12)
            if (progress >= 1) window.clearInterval(timer)
            return { ...file, progress }
          })
        )
      }, 160)
      timers.current.push(timer)
    }
  }

  return (
    <Dropzone
      className="max-w-md"
      label="Drop drawings or a brief"
      hint="PDF, DWG or a page of notes"
      accept=".pdf,.dwg,.png,.jpg,.txt,.md"
      files={files}
      onFiles={add}
      onRemove={(id) => setFiles((current) => current.filter((file) => file.id !== id))}
    />
  )
}
