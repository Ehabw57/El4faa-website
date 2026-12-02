import { CircleAlert } from "lucide-react";
import { Button } from "../ui/Button";

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
};

export function ErrorState({
  title = "حدث خطأ",
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-lg bg-error-container p-3 text-on-error-container"
    >
      <div className="flex items-start gap-space-sm">
        <CircleAlert
          size={20}
          aria-hidden="true"
          className="mt-0.5 shrink-0 text-error"
        />
        <div className="flex flex-col gap-space-xs">
          <span className="text-label-md font-bold text-error">{title}</span>
          <span className="text-body-sm">{message}</span>
          {onRetry && (
            <div className="pt-space-xs">
              <Button variant="secondary" onClick={onRetry}>
                إعادة المحاولة
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
