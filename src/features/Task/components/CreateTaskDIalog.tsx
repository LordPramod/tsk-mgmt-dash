import {
  Dialog,
  FormProvider,
  ReactSelect,
  TextFieldInput,
} from "@/shared/components";
import { DateSelector } from "@/shared/components/ui/DateSelector";
import type { CreateTaskDialogType, CreateTaskType } from "../types";
import { useCreateTask, useCreateTaskMutation } from "../hooks";

export const CreateTaskDialog = ({
  disclosurse,
  editDisclosure,
  setId,
  viewDisclosure,
}: CreateTaskDialogType) => {
  const { mutate, isPending } = useCreateTaskMutation();

  const { formMethods } = useCreateTask();
  const onSubmit = (data: CreateTaskType) => {
    mutate(data, { onSuccess: onModalClose });
  };

  const onModalClose = () => {
    viewDisclosure.onClose();
    disclosurse.onClose();
    editDisclosure.onClose();
    setId(undefined);
  };

  return (
    <Dialog
      size="lg"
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
      isActionLoading={isPending}
    >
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
            <TextFieldInput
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
              options={[
                { label: "test", value: "test" },
                { label: "test", value: "test" },
                { label: "test", value: "test" },
              ]}
              label="Status"
              required
              disabled={viewDisclosure.open}
            />
          </div>

          <div className="min-w-0">
            <ReactSelect
              name="priority"
              options={[
                { label: "test", value: "test" },
                { label: "test", value: "test" },
                { label: "test", value: "test" },
              ]}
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
    </Dialog>
  );
};
