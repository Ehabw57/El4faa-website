import type { ComponentProps } from "react";
import { fieldClasses, fieldErrorClasses } from "../../lib/fieldClasses";

type TextareaProps = ComponentProps<"textarea"> & {
  hasError?: boolean;
};

export function Textarea({
  hasError = false,
  rows = 4,
  className = "",
  ...rest
}: TextareaProps) {
  return (
    <textarea
      rows={rows}
      aria-invalid={hasError || undefined}
      className={`${fieldClasses} resize-y px-space-md py-2.5 leading-relaxed ${hasError ? fieldErrorClasses : ""} ${className}`}
      {...rest}
    />
  );
}
