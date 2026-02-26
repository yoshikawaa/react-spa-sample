import type { ColumnDef } from "@tanstack/table-core";
import type { Customer } from "$lib/types/customer";
import { renderComponent } from "$lib/components/ui/data-table";
import DataTableEmailButton from "./data-table-email-button.svelte";
import DataTableActions from "./data-table-actions.svelte";

export const columns: ColumnDef<Customer>[] = [
  {
    accessorKey: "email",
    header: ({ column }) =>
      renderComponent(DataTableEmailButton, {
        onclick: column.getToggleSortingHandler(),
      }),
  },
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "registrationDate",
    header: "Registration Date",
  },
  {
    accessorKey: "birthDate",
    header: "Birth Date",
  },
  {
    accessorKey: "phoneNumber",
    header: "Phone Number",
  },
  {
    accessorKey: "address",
    header: "Address",
  },
  {
    accessorKey: "role",
    header: "Role",
  },
  {
    id: "actions",
    cell: ({ row }) => {
      return renderComponent(DataTableActions, { email: row.original.email });
    },
  }
];
