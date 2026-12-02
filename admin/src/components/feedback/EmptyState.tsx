import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center rounded-xl bg-surface-container-lowest p-space-xl text-center shadow-sm">
      <div className="mb-space-md flex h-20 w-20 items-center justify-center rounded-2xl bg-surface-container">
        <Icon size={40} aria-hidden="true" className="text-outline" />
      </div>
      <h3 className="mb-space-xs text-headline-sm text-on-surface">{title}</h3>
      {description && (
        <p className="max-w-sm text-body-md text-on-surface-variant">
          {description}
        </p>
      )}
      {action && <div className="mt-space-lg">{action}</div>}
    </div>
  );
}
