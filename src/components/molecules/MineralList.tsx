import type { HTMLAttributes } from "react";

interface MineralListProps extends HTMLAttributes<
  HTMLUListElement | HTMLOListElement
> {
  variant?: "unordered" | "ordered";
}

export default function MineralList({
  variant = "unordered",
  className = "",
  children,
  ...props
}: MineralListProps) {
  const baseClasses =
    "bg-m-panel border border-m-border rounded-xl p-6 ml-2 md:ml-4 pl-8 text-m-sub mb-8 space-y-3 marker:text-m-accent";

  if (variant === "ordered") {
    return (
      <ol
        className={`list-decimal list-outside ${baseClasses} ${className}`}
        {...(props as HTMLAttributes<HTMLOListElement>)}
      >
        {children}
      </ol>
    );
  }

  return (
    <ul
      className={`list-disc list-outside ${baseClasses} ${className}`}
      {...(props as HTMLAttributes<HTMLUListElement>)}
    >
      {children}
    </ul>
  );
}
