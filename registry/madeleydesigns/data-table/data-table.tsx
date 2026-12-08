"use client"

import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
  useTable,
  type ColumnDef,
  type RowData,
} from "@tanstack/react-table"
import * as React from "react"

import { cn } from "@/lib/utils"

/** The TanStack features every DataTable uses: sort, search and pages. */
const dataTableFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowSortingFeature,
  rowPaginationFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns,
  columnMeta: {} as { align?: "left" | "right"; mono?: boolean },
})

type DataTableFeatures = typeof dataTableFeatures

/** A column helper typed to DataTable's features: `const col = dataTableColumns<Row>()`. */
function dataTableColumns<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>()
}

type DataTableProps<TData extends RowData> = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<DataTableFeatures, TData, any>[]
  data: TData[]
  /** The table's name. Read by screen readers; shown when `showCaption`. */
  caption: string
  showCaption?: boolean
  /** Adds a search box that filters every column. */
  searchable?: boolean
  searchPlaceholder?: string
  pageSize?: number
  emptyText?: string
  className?: string
}

/**
 * A ruled table on TanStack Table: sortable headers, search across every
 * column and plain pages. It stays a real <table>, so it copies and prints.
 */
function DataTable<TData extends RowData>({
  columns,
  data,
  caption,
  showCaption = false,
  searchable = true,
  searchPlaceholder = "Search",
  pageSize = 8,
  emptyText = "No rows match.",
  className,
}: DataTableProps<TData>) {
  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    globalFilterFn: "includesString",
    initialState: { pagination: { pageIndex: 0, pageSize } },
  })
  const searchId = React.useId()
  const { pageIndex } = table.state.pagination
  const rows = table.getRowModel().rows
  const total = table.getFilteredRowModel().rows.length
  const first = total === 0 ? 0 : pageIndex * pageSize + 1
  const last = Math.min(total, (pageIndex + 1) * pageSize)

  return (
    <div data-slot="data-table" className={cn("flex w-full flex-col gap-4", className)}>
      {searchable && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor={searchId} className="sr-only">
            Search {caption}
          </label>
          <input
            id={searchId}
            type="search"
            value={String(table.state.globalFilter ?? "")}
            onChange={(event) => table.setGlobalFilter(event.target.value)}
            placeholder={searchPlaceholder}
            className="h-9 w-full max-w-[280px] rounded-md border border-border bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus:border-foreground"
          />
          <p aria-live="polite" className="m-0 font-mono text-xs text-muted-foreground">
            {total} {total === 1 ? "row" : "rows"}
          </p>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-left">
          <caption className={cn("mb-3 text-left text-sm font-medium", !showCaption && "sr-only")}>{caption}</caption>
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id} className="border-b border-foreground/80">
                {group.headers.map((header) => {
                  const sorted = header.column.getIsSorted()
                  const meta = header.column.columnDef.meta
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      aria-sort={sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined}
                      className={cn("py-2.5 pr-4 text-[13px] font-normal text-muted-foreground last:pr-0", meta?.align === "right" && "text-right")}
                    >
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <button
                          type="button"
                          onClick={header.column.getToggleSortingHandler()}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1.5 hover:text-foreground",
                            sorted && "text-foreground"
                          )}
                        >
                          <table.FlexRender header={header} />
                          <SortMark direction={sorted} />
                        </button>
                      ) : (
                        <table.FlexRender header={header} />
                      )}
                    </th>
                  )
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id} className="border-b border-border transition-colors duration-150 hover:bg-card">
                {row.getAllCells().map((cell) => {
                  const meta = cell.column.columnDef.meta
                  return (
                    <td
                      key={cell.id}
                      className={cn(
                        "py-3 pr-4 text-[15px] last:pr-0",
                        meta?.mono && "font-mono text-sm",
                        meta?.align === "right" && "text-right tabular-nums"
                      )}
                    >
                      <table.FlexRender cell={cell} />
                    </td>
                  )
                })}
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="py-10 text-center text-sm text-muted-foreground">
                  {emptyText}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {table.getPageCount() > 1 && (
        <nav aria-label={`${caption} pages`} className="flex items-center justify-between gap-4 text-sm">
          <span className="font-mono text-xs text-muted-foreground">
            {first}–{last} of {total}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="cursor-pointer rounded-md border border-border px-3 py-1.5 hover:border-foreground disabled:cursor-default disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="button"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="cursor-pointer rounded-md border border-border px-3 py-1.5 hover:border-foreground disabled:cursor-default disabled:opacity-40"
            >
              Next
            </button>
          </div>
        </nav>
      )}
    </div>
  )
}

function SortMark({ direction }: { direction: false | "asc" | "desc" }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 8 12" className="h-3 w-2" fill="currentColor">
      <path d="M4 0L8 4H0Z" opacity={direction === "asc" ? 1 : 0.3} />
      <path d="M4 12L0 8H8Z" opacity={direction === "desc" ? 1 : 0.3} />
    </svg>
  )
}

export { DataTable, dataTableColumns, dataTableFeatures }
export type { DataTableFeatures, DataTableProps }
