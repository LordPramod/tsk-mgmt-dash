import React from "react";

export type DialogProps = {
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "full";
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  children: React.ReactNode;
  scrollBehavior?: "inside" | "outside";
  closeOnEscape?: boolean;
  closeOnInteractOutside?: boolean;
  actionButtonVariant?:
    "default" | "link" | "outline" | "secondary" | "ghost" | "destructive";
  hasFooter?: boolean;
  actionButtonLabel?: string;
  cancelButtonLabel?: string;
  isActionLoading?: boolean;
  justifyContent?: React.CSSProperties["justifyContent"];
  onAction?: () => void;
  onCancelAction?: () => void;
};
