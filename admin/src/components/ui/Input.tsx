import type { ComponentProps } from "react";
import { fieldClasses, fieldErrorClasses } from "../../lib/fieldClasses";

type InputProps = ComponentProps<"input"> & {
  hasError?: boolean;
};

export function Input({
  hasError = false,
  className = "",
  ...rest
}: InputProps) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={`${fieldClasses} px-space-md py-2.5 ${hasError ? fieldErrorClasses : ""} ${className}`}
      {...rest}
    />
  );
}
