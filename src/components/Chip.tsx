"use client";

export function Chip({
  label,
  active,
  onClick,
  disabled,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`shrink-0 rounded-full border px-4 py-1.5 text-sm disabled:opacity-40 ${
        active
          ? "border-accent bg-accent text-white"
          : "border-black/10 bg-white text-foreground/70"
      }`}
    >
      {label}
    </button>
  );
}
