import { createContext } from "react";
import type { LucideIcon } from "lucide-react";

export type ToastVariant = "success" | "error";

export type ToastOptions = {
  variant?: ToastVariant;
  icon?: LucideIcon;
};

export type ToastState = {
  message: string;
  variant: ToastVariant;
  icon?: LucideIcon;
};

export type ToastContextValue = {
  showToast: (message: string, options?: ToastOptions) => void;
};

export const ToastContext = createContext<ToastContextValue | null>(null);
