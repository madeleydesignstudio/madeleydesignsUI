import { cn } from "@/lib/utils"

// The studio's arrow: a 20 by 10 line with an open head. No Unicode arrows.
export function Arrow({
  direction = "right",
  className,
}: {
  direction?: "right" | "left"
  className?: string
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 10"
      fill="none"
      className={cn("h-[9px] w-[18px] shrink-0", className)}
    >
      <path
        d={
          direction === "right"
            ? "M0 5H19M19 5L14.5 0.5M19 5L14.5 9.5"
            : "M20 5H1M1 5L5.5 0.5M1 5L5.5 9.5"
        }
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  )
}

export function Chevron({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 8" fill="none" className={cn("h-2 w-3", className)}>
      <path d="M1.5 2L6 6.5L10.5 2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function SearchIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" fill="none" className={cn("size-4", className)}>
      <circle cx="7.5" cy="7.5" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 12L17 17" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export function Mark({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("inline-block size-4 bg-primary", className)} />
}
