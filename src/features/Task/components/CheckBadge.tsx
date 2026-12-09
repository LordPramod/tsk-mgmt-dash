import { priorityColors, statusColors } from "@/shared";
import { Badge } from "@/shared/components";

export const CheckBadge = ({
  status = "",
  type = "status",
}: {
  status?: string;
  type?: "status" | "priority";
}) => {
  const colors = type === "priority" ? priorityColors : statusColors;
  const style = colors[status] ?? {
    bg: "#F1F5F9",
    color: "#334155",
    label: status,
  };

  return (
    <Badge
      className="h-6 w-fit rounded-full border-transparent px-2.5 text-xs font-semibold"
      style={{ backgroundColor: style.bg, color: style.color }}
    >
      {style.label}
    </Badge>
  );
};
