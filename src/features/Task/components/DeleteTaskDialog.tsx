// features/tasks/components/DeleteTaskDialog.tsx

import { Dialog } from "@/shared/components";
import type { DisclosureType } from "@/shared";
import { useDeleteTaskMutation } from "../hooks";

interface DeleteTaskDialogProps {
  disclosure: DisclosureType;
  id?: number;
  setId: (id: undefined) => void;
}

export const DeleteTaskDialog = ({
  disclosure,
  id,
  setId,
}: DeleteTaskDialogProps) => {
  const { mutate, isPending } = useDeleteTaskMutation();

  const onClose = () => {
    disclosure.onClose();
    setId(undefined);
  };

  const onConfirm = () => {
    if (id === undefined) return;

    mutate({ id }, { onSuccess: onClose });
  };

  return (
    <Dialog
      size="md"
      open={disclosure.open}
      onClose={onClose}
      title="Delete task"
      actionButtonLabel="Delete"
      cancelButtonLabel="Cancel"
      onAction={onConfirm}
      actionButtonVariant="destructive"
      onCancelAction={onClose}
      isActionLoading={isPending}
      closeOnInteractOutside={!isPending}
      closeOnEscape={!isPending}
    >
      <p className="text-sm text-muted-foreground">
        Are you sure you want to delete this task?
      </p>
    </Dialog>
  );
};
