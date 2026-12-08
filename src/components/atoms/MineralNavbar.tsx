import { useState, type MouseEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import navigationData from "../../data/navigation.json";

export interface NavChildItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  target?: "blank" | "self";
  badge?: string;
  children?: NavChildItem[];
}

export interface NavigationConfig {
  brand: {
    name: string;
    href: string;
  };
  items: NavItem[];
}

interface MineralNavbarProps {
  config?: NavigationConfig;
  activePath?: string;
  onNavigate?: (href: string) => void;
}

export default function MineralNavbar({
  config = navigationData as NavigationConfig,
  activePath,
  onNavigate,
}: MineralNavbarProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = activePath ?? location.pathname;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/")) {
      e.preventDefault();
      if (onNavigate) {
        onNavigate(href);
      } else {
        navigate(href);
      }
      setMobileOpen(false);
      setOpenDropdown(null);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-m-panel/90 backdrop-blur-md border-b border-m-border transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href={config.brand.href}
          onClick={(e) => handleLinkClick(e, config.brand.href)}
          className="text-base md:text-lg font-bold tracking-tight text-m-main hover:text-m-accent transition-colors shrink-0"
        >
          {config.brand.name}
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-1 lg:gap-2"
        >
          {config.items.map((item) => {
            const isActive =
              currentPath === item.href ||
              currentPath.startsWith(`${item.href}/`);
            const hasChildren = Boolean(item.children?.length);

            return (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => hasChildren && setOpenDropdown(item.href)}
                onMouseLeave={() => hasChildren && setOpenDropdown(null)}
              >
                <a
                  href={item.href}
                  target={item.target ?? "self"}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "text-m-accent bg-m-accent/10"
                      : "text-m-sub hover:text-m-main hover:bg-m-bg/60"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-m-accent/15 text-m-accent border border-m-accent/25">
                      {item.badge}
                    </span>
                  )}
                  {hasChildren && (
                    <svg
                      className="w-3.5 h-3.5 opacity-70"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </a>

                {hasChildren && openDropdown === item.href && (
                  <div className="absolute left-0 top-full pt-1 w-56">
                    <div className="bg-m-panel border border-m-border rounded-xl p-1.5 shadow-lg">
                      {item.children!.map((child) => (
                        <a
                          key={child.href}
                          href={child.href}
                          onClick={(e) => handleLinkClick(e, child.href)}
                          className="block px-3 py-2 rounded-lg text-sm text-m-sub hover:text-m-main hover:bg-m-bg/70 transition-colors"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Abrir o cerrar menú"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-m-border text-m-main hover:bg-m-bg/60 transition-colors"
        >
          {mobileOpen ? (
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="md:hidden border-t border-m-border bg-m-panel px-4 py-3 space-y-1"
        >
          {config.items.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <div key={item.href} className="space-y-1">
                <a
                  href={item.href}
                  target={item.target ?? "self"}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "text-m-accent bg-m-accent/10"
                      : "text-m-main hover:bg-m-bg/60"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-m-accent/15 text-m-accent">
                      {item.badge}
                    </span>
                  )}
                </a>

                {item.children?.map((child) => (
                  <a
                    key={child.href}
                    href={child.href}
                    onClick={(e) => handleLinkClick(e, child.href)}
                    className="block pl-7 pr-3 py-1.5 rounded-lg text-sm text-m-sub hover:text-m-main transition-colors"
                  >
                    {child.label}
                  </a>
                ))}
              </div>
            );
          })}
        </nav>
      )}
    </header>
  );
}
