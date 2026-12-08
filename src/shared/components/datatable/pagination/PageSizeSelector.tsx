import { useForm } from "react-hook-form";

import { ROWS_OPTIONS } from "@/shared/constants";
import { FormProvider } from "../../form";
import { ReactSelect } from "../../select";
import type { PageSizeSelectorProps } from "@/shared/types";

export const PageSizeSelector = ({
  pageSize,
  setPageSize,
}: PageSizeSelectorProps) => {
  const methods = useForm({
    defaultValues: {
      rows: pageSize.toString(),
    },
  });

  return (
    <FormProvider methods={methods} onSubmit={() => {}}>
      <div className="flex items-center gap-2 whitespace-nowrap text-gray-700">
        <span className="text-base">Showing</span>

        <div className="w-20">
          <ReactSelect
            name="rows"
            options={ROWS_OPTIONS}
            extraOnChange={(value) => setPageSize(Number(value as string))}
            isSearchable={false}
          />
        </div>

        <span>per page</span>
      </div>
    </FormProvider>
  );
};
