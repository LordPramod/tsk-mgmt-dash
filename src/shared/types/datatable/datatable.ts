import type { RowData } from "@tanstack/react-table";
import type { TableProps } from "../ui";
import type { TableHeaderProps } from "./header";
import type { TablePaginationProps } from "./pagination";

export type DatatableProps<T extends RowData> = TableProps<T> & {
  header?: TableHeaderProps;
  autoPagination?: boolean;
  pagination?: TablePaginationProps;
};
