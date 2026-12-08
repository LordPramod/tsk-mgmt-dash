import { useForm } from "react-hook-form";
import { type CreateTaskType } from "../types";
import { yupResolver } from "@hookform/resolvers/yup";
import { createTaskSchema } from "@/features/Task/schema";

export const useCreateTask = () => {
  const defaultValues = {
    title: "",
    description: "",
    dueDate: "",
    status: "",
    priority: "",
  };
  const formMethods = useForm<CreateTaskType>({
    resolver: yupResolver(createTaskSchema),
    defaultValues: defaultValues,
  });
  return { formMethods };
};
