import {
  Dialog,
  FormProvider,
  ReactSelect,
  TextFieldInput,
} from "@/shared/components";
import { DatatableWithAutoPagination } from "@/shared/components/datatable/DataTable";
import { DateSelector } from "@/shared/components/ui/DateSelector";
import { useDisclosure } from "@/shared/hooks";
import { useForm } from "react-hook-form";
import { TaskCard } from "./TaskCard";

export const Test = () => {
  const methods = useForm<{ test: string }>();
  const { onClose, onOpen, open } = useDisclosure();
  const onSubmit = (data: { test: string }) => {
    console.log(data.test);
  };
  return (
    <div>
      <Dialog
        onClose={onClose}
        open={open}
        onAction={methods.handleSubmit(onSubmit)}
        title="Add"
      >
        <FormProvider methods={methods} onSubmit={onSubmit}>
          <TextFieldInput name="test" label="This is test label" required />
          <ReactSelect
            name="priority"
            options={[
              { label: "test", value: "test" },
              { label: "test", value: "test" },
              { label: "test", value: "test" },
            ]}
            label="Priority"
            required
          />
          <DateSelector name="from" label="Choose the Date" required />
        </FormProvider>
      </Dialog>

      <DatatableWithAutoPagination
        header={{
          hasSearch: true,
          title: "This is Test",
          hasFilter: true,
          searchText: "Search Anything",
          showHeader: true,
          actionButtonLabel: " Add Task",
          onActionButtonClick: () => onOpen(),
        }}
        columns={[
          { header: "Full Name", accessorKey: "name" },
          { header: "Phone Number", accessorKey: "phone" },
        ]}
        data={[{ name: "Pramod", phone: "Test" }]}
        autoPagination
      />
      <TaskCard />
    </div>
  );
};
