import { Spinner } from "../ui/Spinner";

export function LoadingState({
  message = "جارٍ التحميل...",
}: {
  message?: string;
}) {
  return (
    <div
      role="status"
      className="flex flex-col items-center justify-center gap-space-sm py-space-xl text-on-surface-variant"
    >
      <Spinner size="lg" className="text-primary" />
      <span className="text-body-sm">{message}</span>
    </div>
  );
}
