export type DisclosureType = {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: () => void;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};
