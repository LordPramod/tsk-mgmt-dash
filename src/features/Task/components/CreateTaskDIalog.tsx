import {
  Dialog,
  FormProvider,
  ReactSelect,
  SkeletonForm,
  TextAreaFieldInput,
  TextFieldInput,
} from "@/shared/components";
import { DateSelector } from "@/shared/components/ui/DateSelector";
import type { CreateTaskDialogType, CreateTaskType } from "../types";
import {
  useCreateTask,
  useCreateTaskMutation,
  useGetTaskDetailsById,
  useUpdateTaskById,
} from "../hooks";
import { useEffect } from "react";
import { PRIORITY_DROPDOWN, STATUS_DROPDOWN } from "@/shared";

export const CreateTaskDialog = ({
  disclosurse,
  editDisclosure,
  setId,
  id,
  viewDisclosure,
}: CreateTaskDialogType) => {
  const { data: taskData, isLoading } = useGetTaskDetailsById(
    String(id),
    editDisclosure.open,
    viewDisclosure.open,
  );
  const { mutate, isPending } = useCreateTaskMutation();
  const { mutate: updateMutate, isPending: isUpdating } = useUpdateTaskById();

  const { formMethods } = useCreateTask();
  const onSubmit = (data: CreateTaskType) => {
    if (id && editDisclosure.open) {
      updateMutate({ data: data, id });
    }
    mutate(data, { onSuccess: onModalClose });
  };

  useEffect(() => {
    if (taskData) {
      formMethods.reset(taskData);
    }
  }, [JSON.stringify(taskData)]);

  const onModalClose = () => {
    viewDisclosure.onClose();
    disclosurse.onClose();
    editDisclosure.onClose();
    setId(undefined);
    formMethods.reset({
      description: "",
      dueDate: "",
      priority: "",
      status: "",
      title: "",
    });
  };

  return (
    <Dialog
      size="xl"
      open={disclosurse.open || editDisclosure.open || viewDisclosure.open}
      onClose={onModalClose}
      title={
        disclosurse.open
          ? "Create Task"
          : editDisclosure.open
            ? "Edit Task Detail"
            : "View Task Details"
      }
      onAction={formMethods.handleSubmit(onSubmit)}
      actionButtonLabel={
        disclosurse.open ? "Create" : editDisclosure.open ? "Update" : ""
      }
      onCancelAction={onModalClose}
      isActionLoading={isPending || isUpdating}
    >
      {isLoading ? (
        <SkeletonForm />
      ) : (
        <FormProvider methods={formMethods} onSubmit={onSubmit}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="min-w-0 md:col-span-2">
              <TextFieldInput
                name="title"
                label="Title"
                required
                placeholder="Enter Title"
                disabled={viewDisclosure.open}
              />
            </div>
            <div className="min-w-0 md:col-span-2">
              <TextAreaFieldInput
                name="description"
                label="Description"
                required
                placeholder="Enter Description"
                disabled={viewDisclosure.open}
              />
            </div>

            <div className="min-w-0">
              <ReactSelect
                name="status"
                options={STATUS_DROPDOWN}
                label="Status"
                required
                disabled={viewDisclosure.open}
              />
            </div>

            <div className="min-w-0">
              <ReactSelect
                name="priority"
                options={PRIORITY_DROPDOWN}
                label="Priority"
                required
                disabled={viewDisclosure.open}
              />
            </div>

            <div className="min-w-0 md:col-span-2">
              <DateSelector
                name="dueDate"
                label="Due Date"
                required
                disabled={viewDisclosure.open}
              />
            </div>
          </div>
        </FormProvider>
      )}
    </Dialog>
  );
};
