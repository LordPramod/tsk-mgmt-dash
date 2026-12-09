import type { ChangeEvent } from "react";
import { useController, useFormContext } from "react-hook-form";

import { cn } from "@/lib/utils";

import type { TextAreaInputProps } from "@/shared/types";
import { FormWrapper } from "../wrapper";
import { Textarea } from "../ui/textarea";

export const TextAreaFieldInput = ({
  name,
  handleChange,
  disabled,
  required,
  label,
  placeholder,
  triggers,
  rightIcon,
  isReadOnly = false,
}: TextAreaInputProps) => {
  const { control, trigger } = useFormContext();

  const {
    field: { onChange, onBlur, ref, value },
    fieldState: { error },
  } = useController({
    control,
    name,
  });

  const handleInputChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const value = event.target.value;
    if (isReadOnly) return;

    if (handleChange) {
      handleChange(value);
    }
    onChange(event);
    if (handleChange) void trigger(name);

    triggers?.forEach((triggerName) => void trigger(triggerName));
  };

  const errorText = error?.message;

  return (
    <FormWrapper
      label={label}
      errorText={errorText}
      disabled={disabled}
      required={required}
    >
      <div className="relative">
        <Textarea
          placeholder={placeholder}
          ref={ref}
          value={value ?? ""}
          onBlur={onBlur}
          onChange={disabled || isReadOnly ? undefined : handleInputChange}
          disabled={disabled}
          readOnly={isReadOnly}
          aria-invalid={!!error}
          className={cn(
            "border bg-inherit text-inherit",
            error ? "border-red-500" : "border-gray-400",
            rightIcon && "pr-9",
          )}
        />
        {rightIcon && (
          <span className="pointer-events-none absolute right-3 top-2.5">
            {rightIcon}
          </span>
        )}
      </div>
    </FormWrapper>
  );
};
