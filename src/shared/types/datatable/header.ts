export type TableHeaderProps = {
  title?: string;
  showHeader?: boolean;
  hasSearch?: boolean;
  searchText?: string;
  setSearchText?: (searchText: string) => void;
  hasFilter?: boolean;
  filterChildren?: React.ReactNode;
  actionButtonLabel?: string;
  onActionButtonClick?: VoidFunction;
  hasViewOption?: boolean;
};
