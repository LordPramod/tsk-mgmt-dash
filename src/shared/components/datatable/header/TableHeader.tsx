import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { SearchInput } from "../../input";
import { FormProvider } from "../../form";
import { Button } from "../../ui/button";
import { Tabs, TabsList, TabsTrigger } from "../../ui/tabs";
import { useViewToggle, type ViewMode } from "@/shared/hooks/useViewToggle";
import { ReactSelect } from "../../select";
import {
  PRIORITY_OPTIONS,
  SORT_OPTIONS,
  STATUS_OPTIONS,
} from "@/shared/constants";
import type { FilterValues, TableHeaderProps } from "@/shared/types";

export const TableHeader = ({
  title,
  description,
  actionButtonLabel,
  onActionButtonClick,
  hasViewOption,
}: TableHeaderProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const view = useViewToggle((state) => state.view);
  const setView = useViewToggle((state) => state.setView);
  const [inputValue, setInputValue] = useState(
    searchParams.get("search") ?? "",
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchParamsRef = useRef(searchParams);
  searchParamsRef.current = searchParams;

  const setSearchParamsRef = useRef(setSearchParams);
  setSearchParamsRef.current = setSearchParams;

  const sortBy = searchParams.get("sortBy");
  const order = searchParams.get("order");

  const methods = useForm<FilterValues>({
    defaultValues: {
      status: searchParams.get("status"),
      priority: searchParams.get("priority"),
      sort: sortBy && order ? `${sortBy}:${order}` : null,
    },
  });

  const updateParams = (changes: Record<string, string | null | undefined>) => {
    const current = searchParamsRef.current;
    const next = new URLSearchParams(current);

    Object.entries(changes).forEach(([key, value]) => {
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
    });

    if (next.toString() === current.toString()) return;

    next.set("page", "1");
    setSearchParamsRef.current(next, { replace: true });
  };

  useEffect(() => {
    const term = inputValue.trim();
    if (term === (searchParamsRef.current.get("search") ?? "")) return;

    const timer = setTimeout(() => updateParams({ search: term }), 500);
    return () => clearTimeout(timer);
  }, [inputValue]);

  useEffect(() => {
    const subscription = methods.watch((values) => {
      const [sortByValue, orderValue] = values.sort
        ? values.sort.split(":")
        : [null, null];

      updateParams({
        status: values.status,
        priority: values.priority,
        sortBy: sortByValue,
        order: orderValue,
      });
    });
    return () => subscription.unsubscribe();
  }, [methods]);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-[28px]">
            {title}
          </h1>
          {description && (
            <p className="mt-1 text-sm text-slate-600">{description}</p>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="md:hidden"
            aria-label={mobileMenuOpen ? "Close task menu" : "Open task menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </Button>
          {actionButtonLabel && (
            <Button className="h-11" onClick={onActionButtonClick}>
              {actionButtonLabel}
            </Button>
          )}
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-3 md:hidden">
          <SearchInput
            value={inputValue}
            onChange={setInputValue}
            placeholder="Search by title..."
          />

          <FormProvider methods={methods} onSubmit={() => undefined}>
            <div className="grid grid-cols-2 gap-3">
              <div className="min-w-0">
                <ReactSelect
                  name="status"
                  options={STATUS_OPTIONS}
                  placeholder="Filter By"
                  isClearable
                />
              </div>
              <div className="min-w-0">
                <ReactSelect
                  name="priority"
                  options={PRIORITY_OPTIONS}
                  placeholder="Filter Priority"
                  isClearable
                />
              </div>
              <div className="col-span-2 min-w-0">
                <ReactSelect
                  name="sort"
                  options={SORT_OPTIONS}
                  placeholder="Sort by"
                  isClearable
                />
              </div>
            </div>
          </FormProvider>
        </div>
      )}

      <div className="hidden flex-col gap-3 md:flex md:flex-row md:flex-wrap md:items-center">
        <div className="w-full sm:max-w-[340px]">
          <SearchInput
            value={inputValue}
            onChange={setInputValue}
            placeholder="Search by title..."
          />
        </div>

        <div className="w-full sm:w-auto">
          <FormProvider methods={methods} onSubmit={() => undefined}>
            <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
              <div className="min-w-0 sm:w-[170px]">
                <ReactSelect
                  name="status"
                  options={STATUS_OPTIONS}
                  placeholder="Filter By"
                  isClearable
                />
              </div>
              <div className="min-w-0 sm:w-[170px]">
                <ReactSelect
                  name="priority"
                  options={PRIORITY_OPTIONS}
                  placeholder="Filter Priority"
                  isClearable
                />
              </div>
              <div className="col-span-2 min-w-0 sm:col-span-1 sm:w-[190px]">
                <ReactSelect
                  name="sort"
                  options={SORT_OPTIONS}
                  placeholder="Sort by"
                  isClearable
                />
              </div>
            </div>
          </FormProvider>
        </div>

        {hasViewOption && (
          <Tabs
            className="w-full sm:ml-auto sm:w-auto"
            value={view}
            onValueChange={(value) => setView(value as ViewMode)}
          >
            <TabsList className="h-11 w-full sm:w-auto">
              <TabsTrigger value="table">Table</TabsTrigger>
              <TabsTrigger value="card">Cards</TabsTrigger>
            </TabsList>
          </Tabs>
        )}
      </div>
    </div>
  );
};
