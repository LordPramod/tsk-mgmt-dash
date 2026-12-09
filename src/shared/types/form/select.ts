export type SelectOptionType = {
  label: string;
  value: string;
};
export type ReactSelectProps = {
  name: string;
  options: SelectOptionType[];
  isClearable?: boolean;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  extraOnChange?: (value: string | string[]) => void;

  isSearchable?: boolean;
};
