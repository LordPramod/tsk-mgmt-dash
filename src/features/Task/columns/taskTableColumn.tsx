import type { ColumnDef } from "@tanstack/react-table";

import type { features } from "@/shared/components";
import type { CustomerColumnType, TaskTableType } from "../types";
import { TableActions } from "@/shared/components/datatable/TableActions";
import { CheckBadge } from "../components/CheckBadge";

export const useTaskColumn = ({
  editDisclosure,
  setId,
  deleteDisclosure,
  viewDisclosure,
}: CustomerColumnType): ColumnDef<typeof features, TaskTableType>[] => {
  return [
    { header: "S.N.", cell: ({ row }) => row.index + 1 },
    {
      header: "TASK",
      accessorKey: "title",
      cell: (row) => {
        return (
          <div className="flex flex-col gap-2">
            <h1 className="text-3 font-bold"> {row.row.original.title}</h1>
            <h3>{row.row.original.description}</h3>
          </div>
        );
      },
    },
    {
      header: "STATUS",
      accessorKey: "status",
      cell: (row) => {
        return <CheckBadge status={row.row.original.status} />;
      },
    },
    {
      header: "PRIORITY",
      accessorKey: "priority",
      cell: (row) => {
        return (
          <CheckBadge status={row.row.original.priority} type={"priority"} />
        );
      },
    },
    {
      header: "DUE DATE",
      accessorKey: "dueDate",
    },
    {
      header: "Action",
      cell: ({ row: { original } }) => {
        const id = original.id;
        return (
          <TableActions
            onDelete={() => {
              setId(id);
              deleteDisclosure.onOpen();
            }}
            onEdit={() => {
              setId(id);
              editDisclosure.onOpen();
            }}
            onView={() => {
              setId(id);
              viewDisclosure.onOpen();
            }}
          />
        );
      },
    },
  ];
};
