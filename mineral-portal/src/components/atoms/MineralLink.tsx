import type { AnchorHTMLAttributes } from "react";

export default function MineralLink({
  children,
  href,
  className = "",
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  // Verificamos si es un enlace externo para abrirlo en otra pestaña por defecto
  const isExternal = href?.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : "_self"}
      rel={isExternal ? "noopener noreferrer" : ""}
      className={`
        relative inline-flex items-center justify-center 
        px-3 py-1.5 mx-1 text-sm font-medium
        border border-m-accent/30 bg-m-accent/10 text-m-accent
        hover:bg-m-accent hover:text-m-bg hover:border-m-accent
        transition-all duration-300 rounded-sm
        group
        ${className}
      `}
      {...props}
    >
      {/* 
        Aquí está el "detalle encima" que pedías. 
        Por defecto es una línea sutil arriba que brilla al hacer hover.
        Cuando inyectes eventos (Navidad/Halloween), puedes cambiar este span por un ícono.
      */}
      <span className="absolute top-0 left-0 w-full h-[2px] bg-m-accent opacity-0 group-hover:opacity-100 transition-opacity" />

      {children}

      {/* Indicador visual de enlace externo (opcional pero muy útil) */}
      {isExternal && (
        <svg
          className="w-3 h-3 ml-1.5 opacity-70"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      )}
    </a>
  );
}
