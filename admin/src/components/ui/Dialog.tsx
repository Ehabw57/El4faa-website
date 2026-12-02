import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

type DialogSize = "md" | "2xl";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  size?: DialogSize;
  closeOnBackdrop?: boolean;
  children: ReactNode;
};

const sizes: Record<DialogSize, string> = {
  md: "max-w-md",
  "2xl": "max-w-2xl",
};

export function Dialog({
  open,
  onClose,
  labelledBy,
  size = "md",
  closeOnBackdrop = true,
  children,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (closeOnBackdrop && event.target === event.currentTarget) onClose();
      }}
      className={`m-auto w-full rounded-xl bg-surface-container-lowest p-0 text-on-surface shadow-xl backdrop:bg-inverse-surface/40 backdrop:backdrop-blur-sm ${sizes[size]}`}
    >
      {open && children}
    </dialog>
  );
}
