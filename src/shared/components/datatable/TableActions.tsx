import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DeleteIcon, EditIcon, EyeOpenIcon } from "@/shared/assets";
import type { TableActionsProps } from "@/shared/types";

// import { DeleteIcon, EditIcon, EyeOpenIcon } from "@/shared/assets";

const ActionItem = ({
  label,
  icon,
  onClick,
}: {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}) => (
  <Tooltip>
    <TooltipTrigger
      render={
        <Button
          aria-label={label}
          onClick={onClick}
          variant="ghost"
          className="size-6 min-w-6 p-0 text-black focus:bg-transparent "
        />
      }
    >
      {icon}
    </TooltipTrigger>
    <TooltipContent>{label}</TooltipContent>
  </Tooltip>
);

export const TableActions = ({
  onView,
  onEdit,
  onDelete,
}: TableActionsProps) => {
  return (
    <div className="flex items-center gap-3">
      {!!onView && (
        <ActionItem label="View" icon={<EyeOpenIcon />} onClick={onView} />
      )}

      {!!onEdit && (
        <ActionItem label="Edit" icon={<EditIcon />} onClick={onEdit} />
      )}

      {!!onDelete && (
        <ActionItem label="Delete" icon={<DeleteIcon />} onClick={onDelete} />
      )}
    </div>
  );
};
