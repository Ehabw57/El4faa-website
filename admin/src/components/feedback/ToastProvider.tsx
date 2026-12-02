import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CircleAlert, CircleCheck } from "lucide-react";
import {
  ToastContext,
  type ToastOptions,
  type ToastState,
} from "./toast-context";

const TOAST_DURATION_MS = 3500;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const timerRef = useRef<number | undefined>(undefined);

  const showToast = useCallback(
    (message: string, options: ToastOptions = {}) => {
      window.clearTimeout(timerRef.current);
      setToast({
        message,
        variant: options.variant ?? "success",
        icon: options.icon,
      });
      setIsVisible(true);
      timerRef.current = window.setTimeout(
        () => setIsVisible(false),
        TOAST_DURATION_MS,
      );
    },
    [],
  );

  useEffect(() => () => window.clearTimeout(timerRef.current), []);

  const contextValue = useMemo(() => ({ showToast }), [showToast]);

  const variant = toast?.variant ?? "success";
  const Icon = toast?.icon ?? (variant === "error" ? CircleAlert : CircleCheck);

  return (
    <ToastContext value={contextValue}>
      {children}

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-6 z-50 flex items-center gap-space-sm rounded-xl bg-inverse-surface px-space-md py-space-sm text-inverse-on-surface shadow-xl transition-all duration-300 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
        }`}
      >
        <Icon
          size={20}
          aria-hidden="true"
          className={
            variant === "error" ? "text-error-container" : "text-tertiary-fixed"
          }
        />
        <span className="text-body-sm">{toast?.message}</span>
      </div>
    </ToastContext>
  );
}
