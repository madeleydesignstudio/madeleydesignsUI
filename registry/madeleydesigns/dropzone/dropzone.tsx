"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

type DropFile = {
  id: string
  name: string
  /** Size in bytes. */
  size: number
  /** 0 to 1. Leave it out while the file is waiting. */
  progress?: number
  error?: string
}

type DropzoneProps = Omit<React.ComponentProps<"div">, "onDrop"> & {
  files?: DropFile[]
  /** Called with the files just added. Uploading is yours to do. */
  onFiles?: (files: File[]) => void
  onRemove?: (id: string) => void
  accept?: string
  multiple?: boolean
  label?: string
  hint?: string
  disabled?: boolean
}

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/**
 * A place to drop drawings and briefs. The file input covers the zone, so
 * click, keyboard and drag all land in the same control. Progress is drawn
 * from the `files` you pass back; this component does not upload.
 */
function Dropzone({
  files = [],
  onFiles,
  onRemove,
  accept,
  multiple = true,
  label = "Drop files",
  hint = "or choose them",
  disabled = false,
  className,
  ...props
}: DropzoneProps) {
  const [over, setOver] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  function take(list: FileList | null) {
    if (!list || list.length === 0 || disabled) return
    onFiles?.(Array.from(list))
    if (inputRef.current) inputRef.current.value = ""
  }

  return (
    <div data-slot="dropzone" className={cn("flex w-full flex-col gap-4", className)} {...props}>
      <label
        onDragEnter={(event) => {
          event.preventDefault()
          setOver(true)
        }}
        onDragOver={(event) => {
          event.preventDefault()
          setOver(true)
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOver(false)
        }}
        onDrop={(event) => {
          event.preventDefault()
          setOver(false)
          take(event.dataTransfer.files)
        }}
        className={cn(
          "relative flex cursor-pointer flex-col items-center gap-1 border border-dashed px-6 py-8 text-center focus-within:border-foreground",
          over ? "border-primary bg-background" : "border-border bg-card",
          disabled && "pointer-events-none opacity-40"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          onChange={(event) => take(event.target.files)}
          className="sr-only"
        />
        <span className="font-medium">{label}</span>
        {hint && <span className="text-sm text-muted-foreground">{hint}</span>}
      </label>
      {files.length > 0 && (
        <ul className="m-0 list-none border-t border-border p-0">
          {files.map((file) => {
            const percent = file.progress === undefined ? undefined : Math.round(Math.min(1, Math.max(0, file.progress)) * 100)
            return (
              <li key={file.id} className="flex flex-col gap-2 border-b border-border py-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="min-w-0 truncate font-mono text-sm">{file.name}</span>
                  <span className="shrink-0 font-mono text-xs text-muted-foreground">{formatSize(file.size)}</span>
                  {onRemove && (
                    <button
                      type="button"
                      onClick={() => onRemove(file.id)}
                      className="shrink-0 cursor-pointer text-sm text-primary-text underline-offset-4 hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
                {file.error ? (
                  <p className="m-0 text-sm">{file.error}</p>
                ) : (
                  percent !== undefined && (
                    <div
                      role="progressbar"
                      aria-label={file.name}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={percent}
                      className="h-1 bg-foreground/15"
                    >
                      <div
                        className="h-full bg-primary motion-safe:transition-[width] motion-safe:duration-150"
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  )
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { Dropzone }
export type { DropzoneProps, DropFile }
