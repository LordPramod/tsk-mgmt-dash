import { TableHeader } from "@/shared/components/datatable/header";
import { Button } from "@/shared/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import { CheckBadge } from "./CheckBadge";
import type { TaskTableType } from "../types";

export const TaskCard = ({ data }: { data: TaskTableType[] }) => {
  return (
    <div className="flex flex-col gap-6">
      <TableHeader
        hasFilter
        hasSearch
        showHeader
        title="Tasks"
        hasViewOption
        actionButtonLabel="Add Task"
      />
      <div className="grid grid-cols-4 gap-4">
        {data?.map((item, i) => (
          <Card className="min-w-0" key={i}>
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {item.description}
                <div className="flex gap-4">
                  <CheckBadge status={item.status} />
                  <CheckBadge status={item.priority} type="priority" />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <div className="flex w-full gap-4">
                <Button variant="outline" className="flex-1">
                  View
                </Button>
                <Button variant="outline" className="flex-1">
                  Edit
                </Button>
                <Button variant="destructive" className="flex-1">
                  Delete
                </Button>
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};
