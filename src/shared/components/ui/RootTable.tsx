import { Loader2 } from "lucide-react";
import { flexRender, useTable, type RowData } from "@tanstack/react-table";

import {
  ShadcnTable,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./table";
import { features } from "../common";
import type { TableProps } from "@/shared/types";

export const Table = <T extends RowData>({
  data,
  columns,
  isLoading,
}: TableProps<T>) => {
  const table = useTable({
    features,
    columns,
    data,
    getRowId: (row) => (row as { id: string })?.id,
    manualPagination: true,
  });

  return (
    <ShadcnTable>
      <TableHeader>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow
            key={headerGroup.id}
            className="bg-gray-300 hover:bg-gray-300"
          >
            {headerGroup.headers.map((header) => (
              <TableHead key={header.id}>
                <div>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </div>
              </TableHead>
            ))}
          </TableRow>
        ))}
      </TableHeader>

      <TableBody>
        {isLoading && (
          <TableRow className="hover:bg-transparent">
            <TableCell colSpan={100}>
              <div className="flex w-full justify-center">
                <Loader2 className="size-5 animate-spin" />
              </div>
            </TableCell>
          </TableRow>
        )}

        {table.getRowModel().rows.map((row) => (
          <TableRow key={row.id}>
            {row.getAllCells().map((cell) => (
              <TableCell key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </ShadcnTable>
  );
};
