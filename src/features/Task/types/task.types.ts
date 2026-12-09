import type { DisclosureType } from "@/shared";
import type { Dispatch, SetStateAction } from "react";

export type CreateTaskDialogType = {
  disclosurse: DisclosureType;
  editDisclosure: DisclosureType;
  setId: Dispatch<SetStateAction<number | undefined>>;
  id?: number;
  viewDisclosure: DisclosureType;
};
export type TaskTableType = {
  id: number;
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate: string;
  createdAt: string;
};

export type CreateTaskType = {
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate: string;
};
export type UpdateTaskByIdType = {
  data: CreateTaskType;
  id: number;
};
export type TaskCardPropsType = {
  data: TaskTableType[];
  disclosurse: DisclosureType;
  editDisclosure: DisclosureType;
  setId: Dispatch<SetStateAction<number | undefined>>;
  id?: number;
  viewDisclosure: DisclosureType;
  deleteDisclosure: DisclosureType;
};
