import { useId, type ReactNode } from "react";

type ControlProps = {
  id: string;
  hasError: boolean;
  "aria-describedby"?: string;
};

type FormFieldProps = {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: (controlProps: ControlProps) => ReactNode;
};

export function FormField({
  label,
  required = false,
  hint,
  error,
  children,
}: FormFieldProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? hint;

  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="flex items-center justify-between text-label-md text-on-surface"
      >
        <span>{label}</span>
        {required && <span className="text-label-sm text-error">* مطلوب</span>}
      </label>

      {children({
        id,
        hasError: Boolean(error),
        "aria-describedby": message ? messageId : undefined,
      })}

      {message && (
        <p
          id={messageId}
          role={error ? "alert" : undefined}
          className={`text-label-sm ${error ? "text-error" : "text-on-surface-variant"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
