"use client"

import {
  closestCorners,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useDroppable,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragOverEvent,
  type DragStartEvent,
  type UniqueIdentifier,
} from "@dnd-kit/core"
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import * as React from "react"

import { cn } from "@/lib/utils"

type KanbanColumn = { id: string; title: string }
type KanbanItem = { id: string; column: string; title: string }

type KanbanProps<T extends KanbanItem> = {
  columns: KanbanColumn[]
  items: T[]
  onItemsChange: (items: T[]) => void
  /** What goes on a card under its title. */
  renderCard?: (item: T) => React.ReactNode
  /** Name for the board, read by screen readers. */
  label?: string
  className?: string
}

/**
 * Columns of cards you can drag between, with dnd-kit. Pointer, touch and
 * keyboard all work: focus a card's handle, Space to lift, arrows to move,
 * Space to drop, Escape to cancel.
 */
function Kanban<T extends KanbanItem>({
  columns,
  items,
  onItemsChange,
  renderCard,
  label = "Board",
  className,
}: KanbanProps<T>) {
  // A stable id keeps dnd-kit's aria-describedby the same on server and client.
  const dndId = React.useId()
  const [activeId, setActiveId] = React.useState<UniqueIdentifier | null>(null)
  const startColumn = React.useRef<string | null>(null)
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const columnOf = (id: UniqueIdentifier) =>
    columns.some((column) => column.id === id) ? String(id) : items.find((item) => item.id === id)?.column
  const titleOf = (id: UniqueIdentifier) => items.find((item) => item.id === id)?.title ?? "Card"
  const columnTitle = (id: string | undefined) => columns.find((column) => column.id === id)?.title ?? ""
  const position = (id: UniqueIdentifier) => {
    const column = columnOf(id)
    const list = items.filter((item) => item.column === column)
    return `${list.findIndex((item) => item.id === id) + 1} of ${list.length} in ${columnTitle(column)}`
  }

  const announcements: Announcements = {
    onDragStart: ({ active }) => `Picked up ${titleOf(active.id)}, ${position(active.id)}.`,
    onDragOver: ({ active, over }) => (over ? `${titleOf(active.id)} is now ${position(active.id)}.` : undefined),
    onDragEnd: ({ active, over }) =>
      over ? `Dropped ${titleOf(active.id)}, ${position(active.id)}.` : `Dropped ${titleOf(active.id)}.`,
    onDragCancel: ({ active }) => `Cancelled. ${titleOf(active.id)} went back to ${columnTitle(startColumn.current ?? undefined)}.`,
  }

  const onDragStart = ({ active }: DragStartEvent) => {
    setActiveId(active.id)
    startColumn.current = columnOf(active.id) ?? null
  }

  // Moving between columns happens while dragging, so the card makes room.
  const onDragOver = ({ active, over }: DragOverEvent) => {
    if (!over) return
    const from = columnOf(active.id)
    const to = columnOf(over.id)
    if (!from || !to || from === to) return
    const moved = items.map((item) => (item.id === active.id ? { ...item, column: to } : item))
    const overIndex = moved.findIndex((item) => item.id === over.id)
    const activeIndex = moved.findIndex((item) => item.id === active.id)
    onItemsChange(overIndex >= 0 ? arrayMove(moved, activeIndex, overIndex) : moved)
  }

  const onDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null)
    if (!over || active.id === over.id) return
    const from = items.findIndex((item) => item.id === active.id)
    const to = items.findIndex((item) => item.id === over.id)
    if (from >= 0 && to >= 0) onItemsChange(arrayMove(items, from, to))
  }

  const active = items.find((item) => item.id === activeId)

  return (
    <DndContext
      id={dndId}
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragEnd={onDragEnd}
      onDragCancel={() => setActiveId(null)}
      accessibility={{
        announcements,
        screenReaderInstructions: {
          draggable: "Press Space to pick up the card. Use the arrow keys to move it, Space to drop it, or Escape to cancel.",
        },
      }}
    >
      <section
        data-slot="kanban"
        aria-label={label}
        className={cn("grid auto-cols-[minmax(240px,1fr)] grid-flow-col gap-px overflow-x-auto border border-border bg-border", className)}
      >
        {columns.map((column) => {
          const cards = items.filter((item) => item.column === column.id)
          return (
            <KanbanLane key={column.id} column={column} count={cards.length}>
              <SortableContext items={cards.map((card) => card.id)} strategy={verticalListSortingStrategy}>
                {cards.map((card) => (
                  <KanbanCard key={card.id} id={card.id} title={card.title}>
                    {renderCard?.(card)}
                  </KanbanCard>
                ))}
              </SortableContext>
            </KanbanLane>
          )
        })}
      </section>
      <DragOverlay dropAnimation={{ duration: 180, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }}>
        {active ? (
          <CardBody title={active.title} lifted>
            {renderCard?.(active)}
          </CardBody>
        ) : null}
      </DragOverlay>
    </DndContext>
  )
}

function KanbanLane({ column, count, children }: { column: KanbanColumn; count: number; children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id })
  return (
    <div className="flex min-h-[320px] flex-col bg-card">
      <h3 className="m-0 flex items-baseline justify-between border-b border-border px-4 py-3 text-sm font-medium">
        {column.title}
        <span className="font-mono text-xs font-normal text-muted-foreground">{count}</span>
      </h3>
      <ul
        ref={setNodeRef}
        className={cn(
          "m-0 flex flex-1 list-none flex-col gap-2 p-3 transition-colors duration-150",
          isOver && "bg-background/50"
        )}
      >
        {children}
      </ul>
    </div>
  )
}

function KanbanCard({ id, title, children }: { id: string; title: string; children?: React.ReactNode }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id })
  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Translate.toString(transform), transition }}
      className={cn(isDragging && "opacity-35")}
    >
      <CardBody
        title={title}
        handle={
          <button
            ref={setActivatorNodeRef}
            type="button"
            aria-label={`Move ${title}`}
            className="grid w-6 shrink-0 cursor-grab touch-none place-items-center self-stretch text-muted-foreground hover:text-foreground active:cursor-grabbing"
            {...attributes}
            {...listeners}
          >
            <Grip />
          </button>
        }
      >
        {children}
      </CardBody>
    </li>
  )
}

function CardBody({
  title,
  handle,
  lifted,
  children,
}: {
  title: string
  handle?: React.ReactNode
  lifted?: boolean
  children?: React.ReactNode
}) {
  return (
    <article
      className={cn(
        "flex gap-1 rounded-md border border-border bg-background py-3 pr-3.5 pl-1.5",
        lifted && "border-foreground/60 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.35)] motion-safe:-rotate-1"
      )}
    >
      {handle ?? <span className="grid w-6 shrink-0 place-items-center text-muted-foreground"><Grip /></span>}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <p className="m-0 text-[15px] leading-snug font-medium">{title}</p>
        {children}
      </div>
    </article>
  )
}

function Grip() {
  return (
    <svg aria-hidden="true" viewBox="0 0 8 14" className="h-3.5 w-2" fill="currentColor">
      {[1, 5, 9, 13].flatMap((y) => [1, 7].map((x) => <rect key={`${x}-${y}`} x={x - 1} y={y - 1} width="2" height="2" />))}
    </svg>
  )
}

export { Kanban }
export type { KanbanColumn, KanbanItem, KanbanProps }
