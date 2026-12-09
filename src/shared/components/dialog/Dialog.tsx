import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  ShadcnDialog,
} from "../ui";
import type { DialogProps } from "@/shared/types";
import { Button } from "../ui/button";

const sizeClasses: Record<string, string> = {
  xs: "sm:max-w-xs",
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  full: "sm:max-w-[95vw]",
};

export const Dialog = ({
  size = "md",
  open,
  onClose,
  title,
  children,
  scrollBehavior = "outside",
  closeOnEscape = true,
  closeOnInteractOutside = true,
  hasFooter = true,
  actionButtonLabel = "Create",
  cancelButtonLabel = "Cancel",
  isActionLoading = false,
  justifyContent,
  onAction,
  onCancelAction,
  actionButtonVariant = "default",
}: DialogProps) => {
  return (
    <ShadcnDialog
      open={open}
      disablePointerDismissal={!closeOnInteractOutside}
      onOpenChange={(nextOpen, eventDetails) => {
        if (nextOpen) return;

        if (eventDetails.reason === "escape-key" && !closeOnEscape) {
          eventDetails.cancel();
          return;
        }

        onClose();
      }}
    >
      <DialogContent
        className={cn(
          sizeClasses[size] ?? sizeClasses.md,
          scrollBehavior === "inside"
            ? "flex max-h-[85vh] flex-col"
            : "max-h-[90vh] overflow-y-auto",
        )}
      >
        <DialogHeader>
          <DialogTitle className="text-lg font-bold">{title}</DialogTitle>
        </DialogHeader>

        <div className={cn(scrollBehavior === "inside" && "overflow-y-auto")}>
          {children}
        </div>

        {hasFooter && (
          <DialogFooter style={{ justifyContent }}>
            <Button variant="outline" onClick={onCancelAction}>
              {cancelButtonLabel}
            </Button>

            {actionButtonLabel !== "" ? (
              <Button
                disabled={isActionLoading}
                onClick={onAction}
                variant={actionButtonVariant}
              >
                {isActionLoading && <Loader2 className="animate-spin" />}
                {actionButtonLabel}
              </Button>
            ) : null}
          </DialogFooter>
        )}
      </DialogContent>
    </ShadcnDialog>
  );
};
