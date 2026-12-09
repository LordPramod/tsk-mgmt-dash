import type { Dispatch, SetStateAction } from "react";

export type FilterValues = {
  status: string | null;
  priority: string | null;
  sort: string | null;
};

export type TableHeaderProps = {
  title?: string;
  description?: string;
  actionButtonLabel?: string;
  onActionButtonClick?: () => void;
  hasViewOption?: boolean;
  showHeader?: boolean;
  hasSearch?: boolean;
  searchText?: string;
  setSearchText?: Dispatch<SetStateAction<string>>;
};
