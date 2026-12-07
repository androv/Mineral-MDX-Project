import type { ReactNode } from "react";
import MineralFooter from "../atoms/MineralFooter";
import MineralNavbar from "../atoms/MineralNavbar";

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
    <div className="min-h-screen bg-m-gradient-base flex flex-col">
      <MineralNavbar activePath={activePath} onNavigate={onNavigate} />

      <div className="flex-1 px-4 py-8 md:px-12 md:py-12 flex justify-center">
        <main className="w-full max-w-5xl transition-colors duration-300">
          {hero}
          {children}
        </main>
      </div>

      <MineralFooter onNavigate={onNavigate} />
    </div>
  );
}
