import { useEffect, useState } from "react";

export interface GalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

interface MineralGalleryProps {
  items: GalleryItem[];
  title?: string;
  columns?: 2 | 3 | 4;
}

export default function MineralGallery({
  items,
  title,
  columns = 3,
}: MineralGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeItem =
    selectedIndex !== null && items[selectedIndex]
      ? items[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length,
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, items.length]);

  // Definir el Class dependiendo del numero de columnas deseado
  const gridColsClass = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-2 md:grid-cols-3",
    4: "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
  }[columns];

  if (!items || items.length === 0) return null;

  return (
    <section className="my-10 mx-2 md:mx-4">
      {title && (
        <div className="mb-4 flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-m-accent shrink-0" />
          <h3 className="text-lg font-semibold text-m-main tracking-tight">
            {title}
          </h3>
        </div>
      )}

      {/* Mosaico en cuadrícula */}
      <div className={`grid ${gridColsClass} gap-3 md:gap-4`}>
        {items.map((item, idx) => (
          <button
            key={`${item.src}-${idx}`}
            type="button"
            onClick={() => setSelectedIndex(idx)}
            className="group text-left bg-m-panel border border-m-border rounded-xl overflow-hidden transition-all duration-300 hover:border-m-accent focus:outline-none focus:ring-2 focus:ring-m-accent"
          >
            <div className="aspect-square w-full bg-m-bg overflow-hidden">
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {(item.caption || item.alt) && (
              <div className="px-3 py-2 border-t border-m-border">
                <p className="text-xs text-m-sub truncate">
                  {item.caption || item.alt}
                </p>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Modal / Lightbox para ver en pantalla completa */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-m-bg/90 backdrop-blur-sm p-4 md:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-m-panel border border-m-border rounded-2xl overflow-hidden transition-colors duration-300"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-m-border gap-4">
              <span className="text-xs font-mono text-m-sub">
                {(selectedIndex ?? 0) + 1} / {items.length}
              </span>

              <div className="flex items-center gap-2">
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null
                            ? null
                            : (prev - 1 + items.length) % items.length,
                        )
                      }
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-m-bg border border-m-border text-m-main hover:border-m-accent transition-colors"
                    >
                      ← Anterior
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((prev) =>
                          prev === null ? null : (prev + 1) % items.length,
                        )
                      }
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-m-bg border border-m-border text-m-main hover:border-m-accent transition-colors"
                    >
                      Siguiente →
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Cerrar vista ampliada"
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-m-accent text-m-bg hover:bg-m-accent-hover transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </div>

            <div className="bg-m-bg flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            {(activeItem.caption || activeItem.alt) && (
              <div className="px-5 py-3.5 border-t border-m-border text-sm text-m-sub flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-m-accent shrink-0" />
                <span>{activeItem.caption || activeItem.alt}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
