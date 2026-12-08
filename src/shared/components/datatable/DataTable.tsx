import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import type { RowData } from "@tanstack/react-table";

import { DATA_PER_PAGE } from "@/shared/constants";

import { TableHeader } from "./header";
import { Table } from "../ui";
import { Pagination } from "./pagination/Pagination";
import type { DatatableProps } from "@/shared/types";

export const DatatableWithAutoPagination = <T extends RowData>({
  data,
  columns,
  header,
  isLoading,
}: DatatableProps<T>) => {
  const [searchParams] = useSearchParams();

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(DATA_PER_PAGE);
  const [searchText, setSearchText] = useState(
    searchParams.get("search") ?? "",
  );

  const pageCount = Math.ceil(data.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;

  const paginatedData = data.slice(startIndex, startIndex + pageSize);

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="flex flex-col gap-5">
        {header?.showHeader && (
          <TableHeader
            {...header}
            searchText={searchText}
            setSearchText={setSearchText}
          />
        )}

        <Table data={paginatedData} columns={columns} isLoading={isLoading} />
      </div>

      <Pagination
        currentPage={currentPage}
        onPaginationChange={(page) => setCurrentPage(page)}
        pageCount={pageCount}
        pageSize={pageSize}
        setPageSize={(pageSize) => {
          setPageSize(pageSize);
          setCurrentPage(1);
        }}
      />
    </div>
  );
};
