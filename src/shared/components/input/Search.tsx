import { SearchIcon } from "@/shared/assets";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui";
import type { SearchInputProps } from "@/shared/types";

export const SearchInput = ({
  value,
  onChange,
  placeholder = "Search...",
}: SearchInputProps) => {
  return (
    <InputGroup className="rounded-lg">
      <InputGroupAddon align="inline-start">
        <SearchIcon className="size-5" />
      </InputGroupAddon>

      <InputGroupInput
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
      />
    </InputGroup>
  );
};
