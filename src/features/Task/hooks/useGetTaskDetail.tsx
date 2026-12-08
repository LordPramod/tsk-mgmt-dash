import { useQuery } from "@tanstack/react-query";
import { getTasks, TASK_API_ENDPOINT } from "../api";

export const useGetTaskDetails = () => {
  return useQuery({
    queryKey: [TASK_API_ENDPOINT.GET_ALL_TASK],
    queryFn: () => getTasks(),
    select: ({ data }) => data,
  });
};
