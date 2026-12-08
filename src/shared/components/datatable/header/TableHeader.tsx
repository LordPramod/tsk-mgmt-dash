import { useState } from "react";
import { type FieldValues, useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { useDebounceCallback } from "usehooks-ts";

import { Button } from "@/components/ui/button";
import { useDisclosure } from "@/shared/hooks";
import type { TableHeaderProps } from "@/shared/types";
import { SearchInput } from "../../input";
import { FormProvider } from "../../form";
import { Dialog } from "../../dialog";
import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs";
import { useViewToggle, type ViewMode } from "@/shared/hooks/useViewToggle";

export const TableHeader = ({
  title,
  hasSearch = true,
  setSearchText,
  actionButtonLabel,
  onActionButtonClick,
  hasFilter = true,
  filterChildren,
  hasViewOption,
}: TableHeaderProps) => {
  const { onClose, onOpen, open } = useDisclosure();

  const methods = useForm();
  const [searchParams, setSearchParams] = useSearchParams();

  const [inputValue, setInputValue] = useState(
    searchParams.get("search") ?? "",
  );
  const view = useViewToggle((state) => state.view);
  const setView = useViewToggle((state) => state.setView);
  const updateSearch = useDebounceCallback((term: string) => {
    setSearchText?.(term);

    setSearchParams(
      (prev) => {
        const updatedParams = new URLSearchParams(prev.toString());
        if (term.trim()) {
          updatedParams.set("search", term);
        } else {
          updatedParams.delete("search");
        }
        // Reset page to 1 when searching
        updatedParams.set("page", "1");
        return updatedParams;
      },
      { replace: true },
    );
  }, 500);

  const handleSearchChange = (value: string) => {
    setInputValue(value);
    updateSearch(value);
  };

  const onSubmit = <T extends FieldValues>(data: T) => {
    setSearchParams((prev) => {
      const updatedParams = new URLSearchParams(prev.toString());

      Object.entries(data).forEach(([key, value]) => {
        if (value) {
          updatedParams.set(key, value as string);
        } else {
          updatedParams.delete(key);
        }
      });

      // Reset page to 1
      updatedParams.set("page", "1");
      return updatedParams;
    });
    onClose();
  };

  const onClear = () => {
    const newParams = new URLSearchParams();
    newParams.set("page", "1");

    setSearchParams(newParams);
    setInputValue("");
    methods.reset({});
    onClose();
  };

  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <span className="font-bold text-[28px]">{title}</span>

        {hasSearch && (
          <SearchInput
            value={inputValue}
            onChange={handleSearchChange}
            placeholder="Search..."
          />
        )}
      </div>

      <div className="flex items-center gap-2">
        {hasFilter && (
          <>
            <Button onClick={onOpen}>Filter</Button>
            <Dialog
              open={open}
              onClose={onClose}
              title="Filter"
              actionButtonLabel="Apply"
              cancelButtonLabel="Clear"
              onAction={methods.handleSubmit(onSubmit)}
              onCancelAction={methods.handleSubmit(onClear)}
              justifyContent="space-between"
            >
              <FormProvider methods={methods} onSubmit={onSubmit}>
                {filterChildren}
              </FormProvider>
            </Dialog>
          </>
        )}
        {actionButtonLabel && (
          <Button onClick={onActionButtonClick}>{actionButtonLabel}</Button>
        )}
        {hasViewOption && (
          <Tabs
            value={view}
            onValueChange={(value) => setView(value as ViewMode)}
          >
            <TabsList>
              <TabsTrigger value="table">Table</TabsTrigger>
              <TabsTrigger value="card">Cards</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
      </div>
    </div>
  );
};
