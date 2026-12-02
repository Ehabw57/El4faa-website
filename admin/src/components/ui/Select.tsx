import type { ComponentProps } from "react";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { fieldClasses, fieldErrorClasses } from "../../lib/fieldClasses";

type SelectProps = ComponentProps<"select"> & {
  hasError?: boolean;
  icon?: LucideIcon;
  wrapperClassName?: string;
};

export function Select({
  hasError = false,
  icon: Icon,
  wrapperClassName = "",
  className = "",
  children,
  ...rest
}: SelectProps) {
  return (
    <div className={`relative ${wrapperClassName}`}>
      {Icon && (
        <Icon
          size={18}
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-outline"
        />
      )}

      <select
        aria-invalid={hasError || undefined}
        className={`${fieldClasses} cursor-pointer appearance-none py-2.5 pl-8 ${Icon ? "pr-9" : "pr-space-md"} ${hasError ? fieldErrorClasses : ""} ${className}`}
        {...rest}
      >
        {children}
      </select>

      <ChevronDown
        size={18}
        aria-hidden="true"
        className="pointer-events-none absolute left-2 top-1/2 -translate-y-1/2 text-outline"
      />
    </div>
  );
}
