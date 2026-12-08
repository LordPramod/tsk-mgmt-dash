import "@/shared/styles/pagination.css";

import { ReactPaginate } from "./ReactPaginate"; // was: from "react-paginate"
import { PageSizeSelector } from "./PageSizeSelector";
import type { TablePaginationProps } from "@/shared/types";
import { TablePaginationIcon } from "./TablePaginationIcon";

export const Pagination = ({
  currentPage,
  pageCount,
  onPaginationChange,
  pageSize,
  setPageSize,
}: TablePaginationProps) => {
  const pageRangeDisplayed = 3;
  const marginPagesDisplayed = 2;

  // need to add 1 because pagination change returns the index
  const handlePaginationChange = (selected: number) => {
    onPaginationChange(selected + 1);
  };

  return (
    <div className="flex shrink-0 select-none flex-col items-center justify-between gap-4 p-4 md:flex-row">
      <PageSizeSelector pageSize={pageSize} setPageSize={setPageSize} />

      <ReactPaginate
        forcePage={currentPage - 1}
        pageCount={pageCount}
        pageRangeDisplayed={pageRangeDisplayed}
        marginPagesDisplayed={marginPagesDisplayed}
        previousLabel={<TablePaginationIcon isDisabled={currentPage === 1} />}
        nextLabel={
          <TablePaginationIcon
            isRight={true}
            isDisabled={currentPage === pageCount}
          />
        }
        onPageChange={(page) => handlePaginationChange(page.selected)}
        className="pagination"
        activeClassName="pagination__link--active"
      />
    </div>
  );
};
