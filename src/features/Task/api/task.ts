import { api } from "@/lib";
import { TASK_API_ENDPOINT } from "./url";
import type { CreateTaskType } from "../types";
import { generatePath } from "react-router-dom";

export const getTasks = async () => {
  return await api.get(TASK_API_ENDPOINT.GET_ALL_TASK, {
    // params: {
    //   _page: page,
    //   _per_page: perPage,
    //   ...(search && { "title:contains": search }),
    // },
  });
};

export const createTask = (data: CreateTaskType) =>
  api.post(TASK_API_ENDPOINT.CREATE_TASK, data);

export const deleteTask = ({ id }: { id?: string }) => {
  return api.delete(generatePath(TASK_API_ENDPOINT.DELETE_TASK_BY_ID, { id }));
};
