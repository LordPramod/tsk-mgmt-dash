import ReactPaginateModule from "react-paginate";

type ReactPaginateType = typeof ReactPaginateModule;

export const ReactPaginate: ReactPaginateType =
  (ReactPaginateModule as unknown as { default?: ReactPaginateType }).default ??
  ReactPaginateModule;
