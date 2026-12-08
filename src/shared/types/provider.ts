import type {
  FieldValues,
  SubmitHandler,
  UseFormReturn,
} from "react-hook-form";
import { type TestContext } from "yup";

export type FormProviderProps<TFieldValues extends FieldValues> = {
  methods: UseFormReturn<TFieldValues, TestContext>;
  children: React.ReactNode;
  onSubmit: SubmitHandler<TFieldValues>;
};
