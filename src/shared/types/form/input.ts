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
