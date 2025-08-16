// src/components/table/DataTable.stories.tsx
import type { Meta, StoryObj } from "@storybook/react";
import { DataTable } from "./DataTable";
import type { Column, DataTableProps } from "./types";
import React from "react";

type User = {
  id: number;
  name: string;
  email: string;
  age: number;
  status: "Active" | "Inactive";
};

const columns: Column<User>[] = [
  { key: "name", header: "Name", accessor: "name", sortable: true },
  { key: "email", header: "Email", accessor: "email" },
  { key: "age", header: "Age", accessor: "age", sortable: true, align: "right", width: 90 },
  {
    key: "status",
    header: "Status",
    accessor: (u) => (
      <span className={u.status === "Active" ? "text-green-600" : "text-gray-500"}>{u.status}</span>
    ),
    sortable: true,
    sortAccessor: (u) => u.status,
    width: 120,
  },
];

const data: User[] = [
  { id: 1, name: "Aarav", email: "aarav@example.com", age: 22, status: "Active" },
  { id: 2, name: "Diya", email: "diya@example.com", age: 25, status: "Inactive" },
  { id: 3, name: "Kabir", email: "kabir@example.com", age: 20, status: "Active" },
  { id: 4, name: "Maya", email: "maya@example.com", age: 29, status: "Inactive" },
];

function Demo(args: Omit<DataTableProps<User>, "columns" | "data">) {
  return (
    <div className="p-4">
      <DataTable<User> {...args} columns={columns} data={data} getRowId={(r) => r.id} />
    </div>
  );
}

const meta = {
  title: "Components/DataTable",
  component: Demo,
  argTypes: {
    selectable: { control: "boolean" },
    loading: { control: "boolean" },
  },
} satisfies Meta<typeof Demo>;

export default meta;
type Story = StoryObj<typeof Demo>;

export const Basic: Story = {
  args: { selectable: false, loading: false },
};

export const Sortable: Story = {
  args: { selectable: false, loading: false, initialSort: { key: "age", direction: "asc" } },
};

export const Selectable: Story = {
  args: {
    selectable: true,
    loading: false,
    initialSort: { key: "name", direction: "asc" },
  },
};

export const Loading: Story = {
  args: { loading: true },
};

export const Empty: Story = {
  render: () => (
    <div className="p-4">
      <DataTable<User>
        columns={columns}
        data={[]}
        emptyState={<div className="text-gray-500">No users found</div>}
        getRowId={(r) => r.id}
      />
    </div>
  ),
};
