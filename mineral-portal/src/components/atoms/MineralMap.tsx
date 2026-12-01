interface MineralMapProps {
  src: string;
  title?: string;
  caption?: string;
}

export default function MineralMap({
  src,
  title = "Mapa interactivo",
  caption,
}: MineralMapProps) {
  return (
    <figure className="my-8 mx-2 md:mx-4 bg-m-panel border border-m-border rounded-2xl overflow-hidden transition-colors duration-300">
      <div className="w-full h-65 md:h-90 bg-m-bg">
        <iframe
          src={src}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full border-0 block"
          allowFullScreen
        />
      </div>

      {caption && (
        <figcaption className="px-4 py-2.5 border-t border-m-border text-xs md:text-sm text-m-sub flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-m-accent shrink-0" />
          <span className="leading-snug">{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
