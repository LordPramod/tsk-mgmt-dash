import React from "react";
import { useController, useFormContext } from "react-hook-form";

import type { TextFieldInputProps } from "@/shared/types";
import { FormWrapper } from "../wrapper";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui";

export const TextFieldInput = ({
  type = "text",
  name,
  label,
  placeholder,
  disabled,
  required,
  onChange,
  endElement,
  startElement,
  autoComplete,
}: TextFieldInputProps) => {
  const { control } = useFormContext();
  const {
    field: { value, onChange: hookFormOnChange, ref, onBlur, ...restField },
    fieldState: { error },
  } = useController({
    name,
    control,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;

    const value = event.target.value;

    if (onChange) onChange(value);
    hookFormOnChange(value);
  };

  const errorText = error?.message as string;

  return (
    <FormWrapper
      errorText={errorText}
      label={label}
      disabled={disabled}
      required={required}
    >
      <InputGroup className="rounded-lg">
        {startElement && (
          <InputGroupAddon align="inline-start">{startElement}</InputGroupAddon>
        )}

        <InputGroupInput
          ref={ref}
          type={type}
          value={value ?? ""} // to prevent the error --> component is changing from uncontrolled to controlled
          onChange={handleChange}
          onBlur={onBlur}
          placeholder={placeholder}
          autoComplete={autoComplete}
          disabled={disabled}
          className="disabled:cursor-not-allowed disabled:bg-[#f5f5f5] disabled:text-black disabled:opacity-100"
          {...restField}
        />

        {endElement && (
          <InputGroupAddon align="inline-end">{endElement}</InputGroupAddon>
        )}
      </InputGroup>
    </FormWrapper>
  );
};
