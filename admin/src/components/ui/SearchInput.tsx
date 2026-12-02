import type { ComponentProps } from "react";
import { Search } from "lucide-react";
import { fieldClasses } from "../../lib/fieldClasses";

type SearchInputProps = Omit<ComponentProps<"input">, "type"> & {
  wrapperClassName?: string;
};

export function SearchInput({
  wrapperClassName = "",
  className = "",
  ...rest
}: SearchInputProps) {
  return (
    <div className={`relative ${wrapperClassName}`}>
      <Search
        size={20}
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-outline"
      />
      <input
        type="text"
        inputMode="search"
        aria-label="بحث"
        className={`${fieldClasses} py-2 pl-space-md pr-10 ${className}`}
        {...rest}
      />
    </div>
  );
}
