import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getTaskByID, getTasks, TASK_API_ENDPOINT } from "../api";
import { useSearchParams } from "react-router-dom";

export const useGetTaskDetails = () => {
  const [searchParams] = useSearchParams();

  const params = {
    ...Object.fromEntries(searchParams),
    page: searchParams.get("page") ?? "1",
    limit: "50",
  };

  return useQuery({
    queryKey: [TASK_API_ENDPOINT.GET_ALL_TASK, params],
    queryFn: () => getTasks(params),
    select: ({ data }) => data,
    placeholderData: keepPreviousData,
  });
};

export const useGetTaskDetailsById = (
  id?: string,
  disclosurse?: boolean,
  view?: boolean,
) => {
  return useQuery({
    queryKey: [TASK_API_ENDPOINT.GET_TASK_BY_ID, id],
    queryFn: () => getTaskByID(id),
    select: ({ data }) => data,
    enabled: (!!id && disclosurse) || view,
    staleTime: 0,
  });
};
