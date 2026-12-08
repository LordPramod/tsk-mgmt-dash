import type { Field as BaseField } from "@base-ui/react/field";

export type FieldProps = BaseField.Root.Props & {
  label?: React.ReactNode;
  helperText?: React.ReactNode;
  errorText?: React.ReactNode;
  optionalText?: React.ReactNode;
  required?: boolean;
  fieldRequired?: boolean;
};
