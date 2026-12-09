import { useState } from "react";
import { useController, useFormContext } from "react-hook-form";
import { format, isBefore, isValid, parse, startOfToday } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { FormWrapper } from "../wrapper";
import type { TextFieldInputProps } from "@/shared/types";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Calendar } from "./calendar";
import { Button } from "./button";

const VALUE_FORMAT = "yyyy-MM-dd";

export const DateSelector = ({
  name,
  label,
  placeholder = "Pick a date",
  disabled,
  required,
  onChange,
}: TextFieldInputProps) => {
  const [open, setOpen] = useState(false);

  const { control } = useFormContext();
  const {
    field: { value, onChange: hookFormOnChange, ref, onBlur },
    fieldState: { error },
  } = useController({
    name,
    control,
  });
  const parsed = value ? parse(value, VALUE_FORMAT, new Date()) : undefined;
  const date = parsed && isValid(parsed) ? parsed : undefined;

  const handleSelect = (selected: Date | undefined) => {
    if (disabled || (selected && isBefore(selected, startOfToday()))) return;

    const formatted = selected ? format(selected, VALUE_FORMAT) : "";

    if (onChange) onChange(formatted);
    hookFormOnChange(formatted);
    setOpen(false);
  };

  const errorText = error?.message as string;

  return (
    <FormWrapper
      errorText={errorText}
      label={label}
      disabled={disabled}
      required={required}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button
              ref={ref}
              type="button"
              variant="outline"
              disabled={disabled}
              aria-invalid={!!error}
              data-empty={!date}
              onBlur={onBlur}
              className="w-full justify-start rounded-lg text-left font-normal data-[empty=true]:text-muted-foreground disabled:cursor-not-allowed disabled:bg-[#f5f5f5] disabled:text-black disabled:opacity-100"
            />
          }
        >
          <CalendarIcon />
          {date ? format(date, "PPP") : <span>{placeholder}</span>}
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={handleSelect}
            disabled={{ before: startOfToday() }}
          />
        </PopoverContent>
      </Popover>
    </FormWrapper>
  );
};
