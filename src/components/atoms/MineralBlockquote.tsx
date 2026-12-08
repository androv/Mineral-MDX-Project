import type { BlockquoteHTMLAttributes } from "react";

export default function MineralBlockquote({
  ...props
}: BlockquoteHTMLAttributes<HTMLQuoteElement>) {
  // Verificamos si es un enlace externo para abrirlo en otra pestaña por defecto
  return (
    <blockquote
      className="border-l-4 border-m-accent bg-m-panel px-6 py-5 my-8 mx-2 md:mx-4 rounded-r-xl rounded-l-sm text-m-sub italic"
      {...props}
    ></blockquote>
  );
}
