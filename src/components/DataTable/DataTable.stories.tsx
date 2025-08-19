import type { Meta, StoryObj } from "@storybook/react";
import DataTable from "./DataTable";

const sampleData = [
  { id: 1, name: "John Brown", age: 32, status: "Active", role: "Admin" },
  { id: 2, name: "Jim Green", age: 42, status: "Inactive", role: "User" },
  { id: 3, name: "Joe Black", age: 30, status: "Active", role: "User" },
  { id: 4, name: "Jane Doe", age: 28, status: "Pending", role: "Guest" },
];

const sampleColumns = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "age", title: "Age", dataIndex: "age", sortable: true },
  { key: "status", title: "Status", dataIndex: "status" },
  { key: "role", title: "Role", dataIndex: "role" },
];

const meta: Meta<typeof DataTable> = {
  title: "UI Components/DataTable",
  component: DataTable,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof DataTable>;

export const Default: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    rowKey: "id",
  },
};

export const Selectable: Story = {
  args: {
    data: sampleData,
    columns: sampleColumns,
    rowKey: "id",
    selectable: true,
  },
};

export const LoadingState: Story = {
  args: {
    data: [],
    columns: sampleColumns,
    rowKey: "id",
    loading: true,
  },
};

export const EmptyState: Story = {
  args: {
    data: [],
    columns: sampleColumns,
    rowKey: "id",
  },
};
