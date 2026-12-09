import type { PropsWithChildren } from "react";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { QueryProvider } from "./ReactQueryProvider";
import { Toaster } from "../components/ui/sonner";

export const Provider = ({ children }: PropsWithChildren) => {
  return (
    <QueryClientProvider client={QueryProvider}>
      <BrowserRouter>
        {children}
        <Toaster position="top-right" richColors />
      </BrowserRouter>
    </QueryClientProvider>
  );
};
