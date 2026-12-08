import { FormProvider, TextFieldInput } from "@/shared/components";
import { useForm } from "react-hook-form";

export const Test = () => {
  const methods = useForm();
  return (
    <div>
      <FormProvider
        methods={methods}
        onSubmit={() => console.log("Test", methods.getValues())}
      >
        <TextFieldInput name="Test" label="This is test label" required />
      </FormProvider>
    </div>
  );
};
