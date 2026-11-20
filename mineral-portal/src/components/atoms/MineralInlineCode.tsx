import type { HTMLAttributes } from "react";

export default function MineralInlineCode({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLElement>) {
  // MDX añade clases como 'language-javascript' a los bloques de código.
  // Si tiene esa clase, es parte de un bloque grande y dejamos que MineralCodeBlock lo estilice.
  const isCodeBlock = className?.includes("language-");

  if (isCodeBlock) {
    return (
      <code className={`${className} font-mono`} {...props}>
        {children}
      </code>
    );
  }

  // Estilo para código en línea (ej. `variables_sueltas`)
  return (
    <code
      className={`
        px-1.5 py-0.5 mx-0.5 rounded-md text-sm font-mono
        bg-m-accent/10 text-m-accent border border-m-accent/20
        ${className}
      `}
      {...props}
    >
      {children}
    </code>
  );
}
