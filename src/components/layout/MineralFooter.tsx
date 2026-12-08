import type { MouseEvent } from "react";

export interface FooterSocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface MineralFooterProps {
  brandName?: string;
  brandHref?: string;
  tagline?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  onNavigate?: (href: string) => void;
}

export default function MineralFooter({
  brandName = "AndrovDEV.com",
  brandHref = "/",
  tagline = "Ingeniería frontend, arquitectura de sistemas y bitácoras desde el terreno.",
  linkedinUrl = "https://www.linkedin.com/in/andresrojasvillalobos/",
  instagramUrl = "https://www.instagram.com/androvcr",
  onNavigate,
}: MineralFooterProps) {
  const currentYear = new Date().getFullYear();

  const handleInternalClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (onNavigate && href.startsWith("/")) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="w-full bg-m-panel border-t border-m-border transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 py-8 md:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        {/* Identidad del sitio */}
        <div className="space-y-1">
          <a
            href={brandHref}
            onClick={(e) => handleInternalClick(e, brandHref)}
            className="text-base font-bold tracking-tight text-m-main hover:text-m-accent transition-colors"
          >
            {brandName}
          </a>
          <p className="text-xs sm:text-sm text-m-sub">{tagline}</p>
        </div>

        {/* Enlaces de contacto / redes */}
        <nav
          aria-label="Enlaces sociales y contacto"
          className="flex flex-wrap items-center gap-4 text-sm"
        >
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-m-sub hover:text-m-accent font-medium transition-colors"
            >
              LinkedIn ↗
            </a>
          )}

          {instagramUrl && (
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-m-sub hover:text-m-accent font-medium transition-colors"
            >
              Instagram ↗
            </a>
          )}
        </nav>
      </div>

      {/* Línea inferior de copyright */}
      <div className="border-t border-m-border/60">
        <div className="max-w-5xl mx-auto px-4 py-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-m-sub">
          <span>
            © {currentYear} {brandName}. Todos los derechos reservados.
          </span>
          <span className="font-mono text-[11px] opacity-80">
            Mineral · React + Tailwind
          </span>
        </div>
      </div>
    </footer>
  );
}
