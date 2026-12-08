import type { ReactNode } from "react";
import MineralFooter from "./MineralFooter";
import MineralNavbar from "./MineralNavbar";

interface SiteLayoutProps {
  activePath?: string;
  onNavigate?: (href: string) => void;
  hero?: ReactNode;
  children: ReactNode;
}

export default function SiteLayout({
  activePath = "/",
  onNavigate,
  hero,
  children,
}: SiteLayoutProps) {
  return (
    <div className="relative min-h-screen bg-m-gradient-base flex flex-col">
      {/* Capa exclusiva del patrón con su propia opacidad */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-m-pattern-overlay"
      />

      {/* Contenido por encima */}
      <div className="relative z-10 flex-1 flex flex-col">
        <MineralNavbar activePath={activePath} onNavigate={onNavigate} />
        <div className="flex-1 px-4 py-8 md:px-12 md:py-12 flex justify-center">
          <main className="w-full max-w-5xl transition-colors duration-300">
            {hero}
            {children}
          </main>
        </div>
        <MineralFooter />
      </div>
    </div>
  );
}
