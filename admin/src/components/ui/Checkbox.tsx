import type { ComponentProps } from "react";
// omit : معناها خد كل خصائص الانبوت معادا التايب عشان مفيش حد يغيره بالغلط
type CheckboxProps = Omit<ComponentProps<"input">, "type"> & {
  label?: string;
};

export function Checkbox({ label, className = "", ...rest }: CheckboxProps) {
  const input = (
    <input
      type="checkbox"
      className={`h-4 w-4 cursor-pointer rounded accent-primary focus-ring disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...rest}
    />
  );

  if (!label) return input;

  return (
    <label className="flex cursor-pointer items-center gap-2 text-label-sm text-on-surface">
      {input}
      <span>{label}</span>
    </label>
  );
}
