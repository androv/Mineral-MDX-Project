import type { HTMLAttributes } from "react";

interface MineralCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "highlight";
}

export default function MineralCard({
  children,
  variant = "default",
  className = "",
  ...props
}: MineralCardProps) {
  // Manejamos dos variantes estructurales.
  // Default: se funde sutilmente usando bg-m-bg (útil si la tarjeta va dentro del panel principal)
  // Highlight: usa un borde con el color de acento

  const baseStyle = "rounded-xl p-5 md:p-6 transition-all duration-300";

  const variantStyles = {
    default: "bg-m-bg border border-m-border shadow-sm",
    highlight: "bg-m-panel border-l-4 border-l-m-accent shadow-md",
  };

  return (
    <div
      className={`${baseStyle} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
