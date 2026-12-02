import { getPageItems } from "../../lib/getPageItems";

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  summary?: string;
};

export function Pagination({
  page,
  totalPages,
  onPageChange,
  summary,
}: PaginationProps) {
  const items = getPageItems(page, totalPages);

  return (
    <div className="flex flex-col items-center justify-between gap-space-sm bg-surface-container-low p-space-md text-on-surface-variant sm:flex-row">
      {summary && <span className="text-label-sm">{summary}</span>}

      <nav aria-label="التنقل بين الصفحات" className="flex items-center gap-1">
        {items.map((item, index) =>
          item === "ellipsis" ? (
            <span
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className="px-1 text-outline"
            >
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              aria-label={`الصفحة ${item}`}
              aria-current={item === page ? "page" : undefined}
              onClick={() => item !== page && onPageChange(item)}
              className={`focus-ring rounded px-3 py-1 text-label-md transition-colors ${
                item === page
                  ? "bg-surface-container-lowest font-semibold text-on-surface"
                  : "hover:bg-surface-container"
              }`}
            >
              {item}
            </button>
          ),
        )}
      </nav>
    </div>
  );
}
