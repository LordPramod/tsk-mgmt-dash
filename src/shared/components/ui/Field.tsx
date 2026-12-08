import React from "react";
import { Field as BaseField } from "@base-ui/react/field";
import type { FieldProps } from "@/shared/types";

export const Field = React.forwardRef<HTMLDivElement, FieldProps>(
  function Field(props, ref) {
    const { label, children, helperText, errorText, required, ...rest } = props;
    return (
      <BaseField.Root ref={ref} {...rest}>
        {label && (
          <BaseField.Label className="mb-0 font-bold text-primary">
            {label}
            {required ? <span className="text-red-500">*</span> : undefined}
          </BaseField.Label>
        )}

        {children}

        {helperText && (
          <BaseField.Description>{helperText}</BaseField.Description>
        )}
        {errorText && <BaseField.Error match>{errorText}</BaseField.Error>}
      </BaseField.Root>
    );
  },
);
