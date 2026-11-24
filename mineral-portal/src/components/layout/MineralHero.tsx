import MineralLink from "../atoms/MineralLink";

export interface HeroAction {
  label: string;
  href: string;
}

export interface HeroConfig {
  badge?: string;
  title: string;
  subtitle?: string;
  imageSrc: string;
  imageAlt: string;
  actions?: HeroAction[];
}

interface MineralHeroProps {
  data: HeroConfig;
}

export default function MineralHero({ data }: MineralHeroProps) {
  return (
    <section className="mb-10 rounded-2xl md:rounded-3xl bg-m-panel border border-m-border p-5 md:p-8 transition-colors duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          {data.badge && (
            <span className="inline-block text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-md bg-m-accent/15 text-m-accent border border-m-accent/25">
              {data.badge}
            </span>
          )}

          <h1 className="text-h1 font-extrabold tracking-tight text-m-main leading-[1.1]">
            {data.title}
          </h1>

          {data.subtitle && (
            <p className="text-base md:text-lg text-m-sub leading-relaxed">
              {data.subtitle}
            </p>
          )}

          {data.actions && data.actions.length > 0 && (
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {data.actions.map((action) => (
                <MineralLink key={action.href} href={action.href}>
                  {action.label}
                </MineralLink>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-xl md:rounded-2xl border border-m-border bg-m-bg aspect-16/10">
            <img
              src={data.imageSrc}
              alt={data.imageAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
