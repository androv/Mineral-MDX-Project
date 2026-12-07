interface MineralMetaLineProps {
  label?: string;
  date?: string;
  location?: string;
  className?: string;
}

function formatSpanishDate(dateStr?: string): string | null {
  if (!dateStr) return null;
  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return dateStr;

  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(parsed));
}

export default function MineralMetaLine({
  label,
  date,
  location,
  className = "",
}: MineralMetaLineProps) {
  const formattedDate = formatSpanishDate(date);
  const secondaryItems = [formattedDate, location].filter(Boolean);

  if (!label && secondaryItems.length === 0) return null;

  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 ${className}`}
    >
      {label && (
        <span className="inline-block text-xs font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-m-accent/15 text-m-accent border border-m-accent/25">
          {label}
        </span>
      )}

      {secondaryItems.length > 0 && (
        <span className="text-xs font-mono text-m-sub">
          {secondaryItems.join(" · ")}
        </span>
      )}
    </div>
  );
}
