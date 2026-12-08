import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTask, TASK_API_ENDPOINT } from "../api";

export const useCreateTaskMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationKey: [TASK_API_ENDPOINT.CREATE_TASK],
    mutationFn: createTask,
    onSuccess: () => {
      console.log("Added successfully");
      queryClient.invalidateQueries({
        queryKey: [TASK_API_ENDPOINT.GET_ALL_TASK],
      });
    },
  });
};
