type BasicInputProps = {
  name: string;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  onChange?: (value: string) => void;
};

export type TextFieldInputProps = BasicInputProps & {
  type?: "text" | "password" | "email";

  endElement?: React.ReactNode;
  startElement?: React.ReactNode;

  autoComplete?: string;
};
export type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;

  placeholder?: string;
};
export type TextAreaInputProps = {
  labelHelper?: string;

  name: string;
  label?: string;
  placeholder?: string;

  handleChange?: (value: string | number) => void;
  required?: boolean;
  disabled?: boolean;
  isReadOnly?: boolean;
  leftElement?: React.ReactNode;

  triggers?: string[];

  rightIcon?: React.ReactNode;

  autoCompletionFn?: (rawInput: string) => string;
  autoCompletionOmissionFn?: (rawInput: string) => string;
};
