type SpinnerProps = {
  size?: "sm" | "lg";
  className?: string;
};

const sizes = {
  sm: "h-4 w-4",
  lg: "h-8 w-8",
};

export function Spinner({ size = "sm", className = "" }: SpinnerProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block animate-spin rounded-full border-2 border-current border-t-transparent ${sizes[size]} ${className}`}
    />
  );
}
