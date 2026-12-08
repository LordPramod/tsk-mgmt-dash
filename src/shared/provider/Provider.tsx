import type { PropsWithChildren } from "react";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { QueryProvider } from "./ReactQueryProvider";

export const Provider = ({ children }: PropsWithChildren) => {
  return (
    <QueryClientProvider client={QueryProvider}>
      <BrowserRouter>{children}</BrowserRouter>
    </QueryClientProvider>
  );
};
