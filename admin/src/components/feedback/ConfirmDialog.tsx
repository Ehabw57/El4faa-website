import { useId } from "react";
import { EyeOff, type LucideIcon } from "lucide-react";
import { Button, type ButtonVariant } from "../ui/Button";
import { Dialog } from "../ui/Dialog";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  confirmVariant?: ButtonVariant;
  icon?: LucideIcon;
  isLoading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = "إلغاء",
  confirmVariant = "warning",
  icon: Icon = EyeOff,
  isLoading = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const titleId = useId();

  return (
    <Dialog open={open} onClose={onCancel} labelledBy={titleId}>
      <div className="flex flex-col items-center p-space-lg text-center">
        <div className="mb-space-md flex h-14 w-14 items-center justify-center rounded-full bg-secondary-fixed text-on-secondary-fixed">
          <Icon size={30} aria-hidden="true" />
        </div>

        <h3
          id={titleId}
          className="mb-space-xs text-headline-sm text-on-surface"
        >
          {title}
        </h3>
        <p className="mb-space-lg max-w-xs text-body-sm leading-relaxed text-on-surface-variant">
          {description}
        </p>

        <div className="flex w-full items-center justify-center gap-space-sm">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={onCancel}
            disabled={isLoading}
          >
            {cancelLabel}
          </Button>
          <Button
            variant={confirmVariant}
            className="flex-1"
            onClick={onConfirm}
            isLoading={isLoading}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
