// src/components/table/types.ts
import React from "react";

export type Accessor<T> = keyof T | ((row: T) => React.ReactNode);

export interface Column<T> {
  /** unique key for the column (used for sorting + key) */
  key: string;
  /** header label/node */
  header: React.ReactNode;
  /** how to render a cell; key of T or a render fn */
  accessor: Accessor<T>;
  /** is this column sortable? */
  sortable?: boolean;
  /** optional custom value extractor used for sorting (else we infer) */
  sortAccessor?: (row: T) => unknown;
  /** width like '180px' or number */
  width?: string | number;
  /** text alignment */
  align?: "left" | "center" | "right";
  /** extra class for <td> */
  className?: string;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
  /** stable unique id for each row; strongly recommended (else index used) */
  getRowId?: (row: T, index: number) => string | number;
  initialSort?: { key: string; direction: "asc" | "desc" };
  emptyState?: React.ReactNode;
  className?: string;
}
