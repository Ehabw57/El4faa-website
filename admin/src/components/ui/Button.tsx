import type { ComponentProps } from "react";
import { Spinner } from "./Spinner";

export type ButtonVariant = "primary" | "secondary" | "warning" | "ghost";
type Size = "md" | "lg";

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: Size;
  isLoading?: boolean;
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-container shadow-sm",
  secondary:
    "bg-surface-container text-on-surface hover:bg-surface-container-high",
  warning: "bg-secondary text-on-secondary hover:opacity-90 shadow-sm",
  ghost:
    "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
};

const sizes: Record<Size, string> = {
  md: "px-space-lg py-2 text-label-md",
  lg: "px-space-lg py-2.5 text-label-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled,
  type = "button",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={`inline-flex items-center justify-center gap-space-xs rounded-lg transition-colors focus-ring disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {isLoading && <Spinner />}
      {children}
    </button>
  );
}
