import { create } from "zustand";

export type ViewMode = "table" | "card";

interface ViewToggleState {
  view: ViewMode;
  setView: (view: ViewMode) => void;
}

export const useViewToggle = create<ViewToggleState>()((set) => ({
  view: "table",
  setView: (view) => set({ view }),
}));
