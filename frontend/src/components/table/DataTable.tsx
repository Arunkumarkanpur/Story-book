import React from "react";
import clsx from "clsx";
import { ChevronUp, ChevronDown, ChevronsUpDown, Loader2 } from "lucide-react";
import type { Column, DataTableProps } from "./types";

type SortState = { key: string; direction: "asc" | "desc" } | null;

function getCellContent<T>(row: T, accessor: Column<T>["accessor"]) {
  if (typeof accessor === "function") return accessor(row);
  return (row as any)[accessor] as React.ReactNode;
}

function getSortValue<T>(row: T, col: Column<T>) {
  if (col.sortAccessor) return col.sortAccessor(row);
  if (typeof col.accessor === "function") {
    // render functions may return nodes; fallback to string compare
    const out = col.accessor(row);
    return typeof out === "string" || typeof out === "number" ? out : String(out);
  }
  return (row as any)[col.accessor];
}

function compare(a: unknown, b: unknown) {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" });
}

export function DataTable<T>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
  getRowId,
  initialSort = null,
  emptyState,
  className,
}: DataTableProps<T>) {
  const [sort, setSort] = React.useState<SortState>(initialSort);
  const [selected, setSelected] = React.useState<Set<string | number>>(new Set());

  const resolveId = React.useCallback(
    (row: T, idx: number) =>
      (getRowId ? getRowId(row, idx) : (row as any)?.id ?? idx) as string | number,
    [getRowId]
  );

  const sortedData = React.useMemo(() => {
    if (!sort) return data;
    const col = columns.find((c) => c.key === sort.key);
    if (!col || !col.sortable) return data;
    const copy = [...data];
    copy.sort((ra, rb) => {
      const va = getSortValue(ra, col);
      const vb = getSortValue(rb, col);
      const res = compare(va, vb);
      return sort.direction === "asc" ? res : -res;
    });
    return copy;
  }, [data, columns, sort]);

  const allVisibleSelected =
    sortedData.length > 0 &&
    sortedData.every((row, i) => selected.has(resolveId(row, i)));

  const toggleSort = (key: string) => {
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, direction: "asc" };
      return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
    });
  };

  const updateSelection = (updater: (prev: Set<string | number>) => Set<string | number>) => {
    setSelected((prev) => {
      const next = updater(prev);
      if (onRowSelect) {
        const selectedRows: T[] = [];
        sortedData.forEach((row, idx) => {
          const id = resolveId(row, idx);
          if (next.has(id)) selectedRows.push(row);
        });
        onRowSelect(selectedRows);
      }
      return next;
    });
  };

  return (
    <div className={clsx("w-full overflow-x-auto border rounded-xl", className)}>
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50 dark:bg-gray-800/60">
          <tr className="text-left text-gray-600 dark:text-gray-200">
            {selectable && (
              <th className="w-10 px-3 py-3">
                <input
                  type="checkbox"
                  aria-label="Select all rows"
                  checked={allVisibleSelected}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    updateSelection(() => {
                      const next = new Set<string | number>();
                      if (checked) {
                        sortedData.forEach((row, idx) => {
                          next.add(resolveId(row, idx));
                        });
                      }
                      return next;
                    });
                  }}
                />
              </th>
            )}
            {columns.map((col) => {
              const isSorted = sort?.key === col.key;
              const ariaSort = isSorted ? (sort!.direction === "asc" ? "ascending" : "descending") : "none";
              return (
                <th
                  key={col.key}
                  scope="col"
                  style={{ width: col.width }}
                  className={clsx(
                    "px-3 py-3 font-semibold select-none",
                    col.align === "center" && "text-center",
                    col.align === "right" && "text-right",
                    col.align === "left" && "text-left"
                  )}
                  aria-sort={ariaSort as React.AriaAttributes["aria-sort"]}
                >
                  {col.sortable ? (
                    <button
                      type="button"
                      onClick={() => toggleSort(col.key)}
                      className="inline-flex items-center gap-1 hover:opacity-80 focus:outline-none"
                    >
                      <span>{col.header}</span>
                      {isSorted ? (
                        sort!.direction === "asc" ? <ChevronUp size={16} /> : <ChevronDown size={16} />
                      ) : (
                        <ChevronsUpDown size={16} />
                      )}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
          {/* Loading state */}
          {loading && (
            <tr>
              <td
                className="px-3 py-6 text-center text-gray-500 dark:text-gray-400"
                colSpan={columns.length + (selectable ? 1 : 0)}
              >
                <span className="inline-flex items-center gap-2">
                  <Loader2 className="animate-spin" size={18} />
                  Loading…
                </span>
              </td>
            </tr>
          )}

          {/* Empty state */}
          {!loading && sortedData.length === 0 && (
            <tr>
              <td
                className="px-3 py-6 text-center text-gray-500 dark:text-gray-400"
                colSpan={columns.length + (selectable ? 1 : 0)}
              >
                {emptyState ?? "No data available"}
              </td>
            </tr>
          )}

          {/* Data rows */}
          {!loading &&
            sortedData.map((row, idx) => {
              const id = resolveId(row, idx);
              const isChecked = selected.has(id);
              return (
                <tr key={String(id)} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  {selectable && (
                    <td className="px-3 py-2">
                      <input
                        type="checkbox"
                        aria-label={`Select row ${idx + 1}`}
                        checked={isChecked}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          updateSelection((prev) => {
                            const next = new Set(prev);
                            if (checked) next.add(id);
                            else next.delete(id);
                            return next;
                          });
                        }}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={clsx(
                        "px-3 py-2 text-gray-800 dark:text-gray-100",
                        col.align === "center" && "text-center",
                        col.align === "right" && "text-right",
                        col.className
                      )}
                    >
                      {getCellContent(row, col.accessor)}
                    </td>
                  ))}
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}
