import type { FormWrapperProps } from "@/shared/types";
import { Field } from "../ui";

export const FormWrapper = ({
  children,
  label,
  disabled,
  errorText,
  required,
}: FormWrapperProps) => {
  return (
    <Field
      label={label}
      invalid={!!errorText && !disabled}
      disabled={disabled}
      required={required}
      errorText={errorText}
    >
      {children}
    </Field>
  );
};
