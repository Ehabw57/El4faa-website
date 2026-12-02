import type { ContentStatus } from "../../types/content";

const statusConfig: Record<
  ContentStatus,
  { label: string; badge: string; dot: string }
> = {
  published: {
    label: "منشور",
    badge: "bg-tertiary-fixed text-on-tertiary-fixed",
    dot: "bg-primary",
  },
  hidden: {
    label: "مخفي",
    badge: "bg-surface-container-high text-on-surface-variant",
    dot: "bg-outline",
  },
};

export function StatusBadge({ status }: { status: ContentStatus }) {
  const { label, badge, dot } = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-label-sm ${badge}`}
    >
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}
