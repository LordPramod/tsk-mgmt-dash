import { api } from "@/lib";
import { TASK_API_ENDPOINT } from "./url";
import {
  type CreateTaskType,
  type TaskTableType,
  type UpdateTaskByIdType,
} from "../types";
import { generatePath } from "react-router-dom";

export const getTasks = async (params: Record<string, string>) => {
  return await api.get<TaskTableType[]>(TASK_API_ENDPOINT.GET_ALL_TASK, {
    params,
  });
};
export const getTaskByID = async (id?: string) => {
  return api.get<TaskTableType>(
    generatePath(TASK_API_ENDPOINT.GET_TASK_BY_ID, { id }),
  );
};
export const createTask = (data: CreateTaskType) =>
  api.post(TASK_API_ENDPOINT.CREATE_TASK, data);

export const deleteTask = ({ id }: { id?: string }) => {
  return api.delete(generatePath(TASK_API_ENDPOINT.DELETE_TASK_BY_ID, { id }));
};
export const updateTaskById = ({ data, id }: UpdateTaskByIdType) =>
  api.put<CreateTaskType>(
    generatePath(TASK_API_ENDPOINT.UPDATE_TASK_BY_ID, {
      id: String(id),
    }),
    data,
  );
export const deleteTaskByID = ({ id }: { id?: number }) => {
  return api.delete(
    generatePath(TASK_API_ENDPOINT.DELETE_TASK_BY_ID, { id: id?.toString() }),
  );
};
