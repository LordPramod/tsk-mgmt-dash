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
import type { TaskCardPropsType } from "../types";

export const TaskCard = ({
  data,
  disclosurse,
  editDisclosure,
  setId,
  viewDisclosure,
  deleteDisclosure,
}: TaskCardPropsType) => {
  const handleView = (id: number) => {
    viewDisclosure.onOpen();
    setId(id);
  };
  const handleDelete = (id: number) => {
    deleteDisclosure.onOpen();
    setId(id);
  };
  const handleEdit = (id: number) => {
    editDisclosure.onOpen();
    setId(id);
  };
  return (
    <div className="flex flex-col gap-6">
      <TableHeader
        title="Tasks"
        hasViewOption
        actionButtonLabel="Add Task"
        onActionButtonClick={disclosurse.onOpen}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data?.length > 0 ? (
          data?.map((item) => (
            <Card className="min-w-0" key={item.id}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-4">
                  {item.description}
                  <div className="flex gap-4">
                    <CheckBadge status={item?.status} />
                    <CheckBadge status={item?.priority} type="priority" />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-2">
                <div className="flex w-full gap-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleView(item?.id)}
                  >
                    View
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleEdit(item?.id)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    className="flex-1"
                    onClick={() => handleDelete(item?.id)}
                  >
                    Delete
                  </Button>
                </div>
              </CardFooter>
            </Card>
          ))
        ) : (
          <p>No tasks found.</p>
        )}
      </div>
    </div>
  );
};
