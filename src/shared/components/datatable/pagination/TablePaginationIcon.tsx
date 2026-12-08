import { ArrowLeftIcon } from "@/shared/assets";
import { cn } from "@/lib/utils";
import type { TablePaginationIconProps } from "@/shared/types";

export const TablePaginationIcon = ({
  isDisabled,
  isRight,
}: TablePaginationIconProps) => {
  return (
    <div
      className={cn(
        "grid size-7 place-items-center rounded-full hover:bg-gray-50 2xl:size-8",
        isDisabled
          ? "cursor-not-allowed opacity-30"
          : "cursor-pointer opacity-100",
        isRight && "rotate-180",
      )}
    >
      <ArrowLeftIcon />
    </div>
  );
};
