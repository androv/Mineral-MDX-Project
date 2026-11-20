import type { HTMLAttributes } from "react";

export default function MineralCodeBlock({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLPreElement>) {
  return (
    <div className="relative my-8 group">
      {/* Etiqueta decorativa superior */}
      <div className="absolute -top-3 left-4 px-2 py-0.5 bg-m-bg border border-m-border rounded text-xs text-m-sub font-mono uppercase tracking-wider shadow-sm z-10">
        Código
      </div>

      <pre
        className={`
          relative bg-m-bg border border-m-border border-l-4 border-l-m-accent 
          rounded-r-xl rounded-l-sm p-5 pt-6 overflow-x-auto 
          text-sm font-mono text-m-sub shadow-inner
          ${className}
        `}
        {...props}
      >
        {children}
      </pre>
    </div>
  );
}
