import type { features } from "@/shared/components";
import type { RowData, TableOptions } from "@tanstack/react-table";

export type TableProps<T extends RowData> = {
  data: T[];
  columns: TableOptions<typeof features, T>["columns"];
  isLoading?: boolean;
};
