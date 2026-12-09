import { useState } from "react";

import { DatatableWithAutoPagination } from "@/shared/components/datatable/DataTable";
import { useDisclosure } from "@/shared/hooks";
import { useViewToggle } from "@/shared/hooks/useViewToggle";

import { TaskCard } from "./TaskCard";
import { useGetTaskDetails } from "../hooks";
import { CreateTaskDialog } from ".";
import { useTaskColumn } from "../columns/taskTableColumn";
import { DeleteTaskDialog } from "./DeleteTaskDialog";

export const Task = () => {
  const createDisclosure = useDisclosure();
  const editDisclosure = useDisclosure();
  const deleteDisclosure = useDisclosure();
  const viewDisclosure = useDisclosure();
  const [id, setId] = useState<number | undefined>();

  const view = useViewToggle((state) => state.view);

  // Test Data

  const { data: taskData, isLoading } = useGetTaskDetails();
  const taskColumn = useTaskColumn({
    editDisclosure,
    setId,
    deleteDisclosure,
    viewDisclosure,
  });

  return (
    <div>
      <CreateTaskDialog
        disclosurse={createDisclosure}
        editDisclosure={editDisclosure}
        setId={setId}
        viewDisclosure={viewDisclosure}
        id={id}
      />
      <DeleteTaskDialog disclosure={deleteDisclosure} setId={setId} id={id} />
      <div className="md:hidden">
        <TaskCard
          data={taskData ?? []}
          disclosurse={createDisclosure}
          editDisclosure={editDisclosure}
          setId={setId}
          viewDisclosure={viewDisclosure}
          deleteDisclosure={deleteDisclosure}
          id={id}
        />
      </div>

      <div className="hidden md:block">
        {view === "table" ? (
          <DatatableWithAutoPagination
            header={{
              hasSearch: true,
              title: "Tasks",
              showHeader: true,
              actionButtonLabel: "Add Task",
              onActionButtonClick: createDisclosure.onOpen,
              hasViewOption: true,
            }}
            columns={taskColumn}
            data={taskData ?? []}
            isLoading={isLoading}
            autoPagination
          />
        ) : (
          <TaskCard
            data={taskData ?? []}
            disclosurse={createDisclosure}
            editDisclosure={editDisclosure}
            setId={setId}
            viewDisclosure={viewDisclosure}
            deleteDisclosure={deleteDisclosure}
            id={id}
          />
        )}
      </div>
    </div>
  );
};
