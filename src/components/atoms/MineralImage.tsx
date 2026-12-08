import type { ImgHTMLAttributes } from "react";

export type ImageVariant = "default" | "banner" | "left" | "right";

interface MineralImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  variant?: ImageVariant;
}

export default function MineralImage({
  src,
  alt,
  title,
  variant,
  className = "",
  ...props
}: MineralImageProps) {
  // Detecta si el title en Markdown empieza por banner, left o right:
  // Ej: ![alt](url "banner") o ![alt](url "left | Pie de foto opcional")
  let resolvedVariant: ImageVariant = variant ?? "default";
  let cleanCaption = alt;

  if (title) {
    const [prefix, customCaption] = title.split("|").map((s) => s.trim());
    const normalized = prefix.toLowerCase();

    if (
      normalized === "banner" ||
      normalized === "left" ||
      normalized === "right"
    ) {
      resolvedVariant = normalized;
      cleanCaption = customCaption || alt;
    } else {
      cleanCaption = title;
    }
  }

  // Clases del contenedor <figure> según la variante (Mobile-First)
  const figureLayouts: Record<ImageVariant, string> = {
    default: "my-8 mx-2 md:mx-4",
    banner: "my-8 w-full",
    left: "my-6 mx-2 md:float-left md:w-64 lg:w-72 md:mr-6 md:mb-4 md:mt-1 md:ml-4",
    right:
      "my-6 mx-2 md:float-right md:w-64 lg:w-72 md:ml-6 md:mb-4 md:mt-1 md:mr-4",
  };

  // Proporción y altura de la imagen según la variante
  const imgLayouts: Record<ImageVariant, string> = {
    default: "w-full h-auto max-h-[32rem] object-cover",
    banner: "w-full h-[220px] md:h-[350px] object-cover",
    left: "w-full aspect-square object-cover",
    right: "w-full aspect-square object-cover",
  };

  return (
    <figure
      className={`bg-m-panel border border-m-border rounded-2xl overflow-hidden transition-colors duration-300 ${figureLayouts[resolvedVariant]}`}
    >
      <div className="bg-m-bg overflow-hidden">
        <img
          src={src}
          alt={alt ?? ""}
          loading="lazy"
          decoding="async"
          className={`block ${imgLayouts[resolvedVariant]} ${className}`}
          {...props}
        />
      </div>

      {cleanCaption && (
        <figcaption className="px-4 py-2.5 border-t border-m-border text-xs md:text-sm text-m-sub flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-m-accent shrink-0" />
          <span className="leading-snug">{cleanCaption}</span>
        </figcaption>
      )}
    </figure>
  );
}
