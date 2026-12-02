import { useContext } from "react";
import { ToastContext } from "../components/feedback/toast-context";

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast لازم يتستخدم جوه ToastProvider");
  }

  return context;
}
