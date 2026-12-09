import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createTask,
  deleteTaskByID,
  TASK_API_ENDPOINT,
  updateTaskById,
} from "../api";
import { toast } from "sonner";

export const useCreateTaskMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [TASK_API_ENDPOINT.CREATE_TASK],
    mutationFn: createTask,
    onSuccess: () => {
      toast.success("Task Successfully Added", { duration: 3000 });
      queryClient.invalidateQueries({
        queryKey: [TASK_API_ENDPOINT.GET_ALL_TASK],
      });
    },
    onError: (data) => {
      toast.error(data.message);
    },
  });
};

export const useUpdateTaskById = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [TASK_API_ENDPOINT.UPDATE_TASK_BY_ID],
    mutationFn: updateTaskById,
    onSuccess: () => {
      toast.success("Task successfully updated");
      queryClient.invalidateQueries({
        queryKey: [TASK_API_ENDPOINT.GET_ALL_TASK],
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
export const useDeleteTaskMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [TASK_API_ENDPOINT.DELETE_TASK_BY_ID],
    mutationFn: ({ id }: { id?: number }) => deleteTaskByID({ id }),
    onSuccess: () => {
      toast.success("Delete successfully");
      queryClient.invalidateQueries({
        queryKey: [TASK_API_ENDPOINT.GET_ALL_TASK],
      });
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });
};
