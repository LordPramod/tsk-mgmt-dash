import type { DisclosureType } from "@/shared";
import type React from "react";

export type CustomerColumnType = {
  editDisclosure: DisclosureType;
  deleteDisclosure: DisclosureType;
  viewDisclosure: DisclosureType;
  setId: React.Dispatch<React.SetStateAction<number | undefined>>;
};
