import type { HTMLAttributes } from "react";

export default function MineralParagraph({
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className="text-lg text-m-sub leading-relaxed mb-6 px-2 md:px-4"
      {...props}
    >
      {children}
    </p>
  );
}
