import { Badge } from "@/shared/components";

const statusColors: Record<
  string,
  { bg: string; color: string; label: string }
> = {
  todo: { bg: "#F1F5F9", color: "#334155", label: "To do" },
  in_progress: { bg: "#E0E7FF", color: "#3730A3", label: "In progress" },
  done: { bg: "#DCFCE7", color: "#166534", label: "Done" },
};

const priorityColors: Record<
  string,
  { bg: string; color: string; label: string }
> = {
  low: { bg: "#F1F5F9", color: "#334155", label: "Low" },
  medium: { bg: "#FEF3C7", color: "#92400E", label: "Medium" },
  high: { bg: "#FEE2E2", color: "#991B1B", label: "High" },
};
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
