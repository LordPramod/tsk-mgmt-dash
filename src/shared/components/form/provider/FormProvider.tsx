import type { FormProviderProps } from "@/shared/types";
import {
  FormProvider as ReactHookFormProvider,
  type FieldValues,
} from "react-hook-form";
export const FormProvider = <TFieldValues extends FieldValues>({
  children,
  methods,
  onSubmit,
}: FormProviderProps<TFieldValues>) => {
  return (
    <ReactHookFormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className="h-full">
        {children}
      </form>
    </ReactHookFormProvider>
  );
};
