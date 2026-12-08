import type { HTMLAttributes } from "react";

interface MineralHeaderProps extends HTMLAttributes<HTMLHeadingElement> {
  level: 1 | 2 | 3 | 4 | 5 | 6;
}

export default function MineralHeader({
  level,
  className = "",
  children,
  ...props
}: MineralHeaderProps) {
  // Magia de React: Convierte el número de nivel en una etiqueta HTML dinámica (h1, h2, etc.)
  const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

  // Diccionario de estilos jerárquicos alineados al diseño tecnológico oscuro
  const styles = {
    1: "text-h1 font-extrabold text-m-main mb-6 mt-10 tracking-tight",
    2: "text-h2 font-bold text-m-main mb-4 mt-8 tracking-tight border-b border-m-border pb-2",
    3: "text-h3 font-semibold text-m-main mb-4 mt-6",
    4: "text-xl font-medium text-m-main mb-3 mt-6", // Puedes seguir usando fijos de Tailwind para los menores
    5: "text-lg font-medium text-m-sub mb-2 mt-4",
    6: "text-base font-medium text-m-sub mb-2 mt-4 uppercase tracking-wider",
  };

  return (
    <Tag className={`${styles[level]} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
