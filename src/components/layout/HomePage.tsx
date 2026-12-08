import { MDXProvider } from "@mdx-js/react";
import type { ComponentType } from "react";
import type { MdxPostMeta } from "../../types/mineral";
import MineralLink from "../atoms/MineralLink";
import MineralHero, { type HeroConfig } from "../molecules/MineralHero";
import MineralMetaLine from "../molecules/MineralMetaline";
import SeoHead from "./SeoHead";
import SiteLayout from "./SiteLayout";

interface AboutCardItem {
  eyebrow: string;
  title: string;
  description: string;
}

interface MineralShowcaseConfig {
  badge?: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}

interface HomeMdxModule {
  default: ComponentType<any>;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
  aboutCards?: AboutCardItem[];
  mineralShowcase?: MineralShowcaseConfig;
}

interface SectionMdxModule {
  default: ComponentType<any>;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
}

interface ContentItem {
  slug: string;
  path: string;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
}

const homeModules = import.meta.glob("/src/content/index.mdx", {
  eager: true,
}) as Record<string, HomeMdxModule>;

const visionesModules = import.meta.glob("/src/content/visiones/*.mdx", {
  eager: true,
}) as Record<string, SectionMdxModule>;

const viajesModules = import.meta.glob("/src/content/viajes/*.mdx", {
  eager: true,
}) as Record<string, SectionMdxModule>;

function extractPosts(
  modules: Record<string, SectionMdxModule>,
  section: string,
  limit: number,
): ContentItem[] {
  const items: ContentItem[] = [];

  for (const [filePath, mod] of Object.entries(modules)) {
    const fileName =
      filePath
        .split("/")
        .pop()
        ?.replace(/\.mdx$/, "") ?? "";
    if (!fileName || fileName === "index" || fileName === "_index") continue;

    const slug = mod.meta?.slug ?? fileName;
    items.push({
      slug,
      path: `/${section}/${slug}`,
      meta: mod.meta,
      hero: mod.hero,
    });
  }

  items.sort((a, b) => {
    const dateA = a.meta?.date ? Date.parse(a.meta.date) : 0;
    const dateB = b.meta?.date ? Date.parse(b.meta.date) : 0;
    return dateB - dateA;
  });

  return items.slice(0, limit);
}

export default function HomePage() {
  const homeDoc = Object.values(homeModules)[0];
  const IntroComponent = homeDoc?.default;
  const aboutCards = homeDoc?.aboutCards ?? [];
  const showcase = homeDoc?.mineralShowcase;

  const latestVisiones = extractPosts(visionesModules, "visiones", 3);
  const [featuredVision, ...otherVisiones] = latestVisiones;
  const latestViajes = extractPosts(viajesModules, "viajes", 2);

  return (
    <>
      <SeoHead meta={homeDoc?.meta} imageSrc={homeDoc?.hero?.imageSrc} />

      <SiteLayout
        activePath="/"
        hero={homeDoc?.hero ? <MineralHero data={homeDoc.hero} /> : undefined}
      >
        <div className="space-y-14">
          {/* 1. VISIONES (Protagonista principal) */}
          {featuredVision && (
            <section className="space-y-6">
              <div className="flex items-end justify-between gap-4 border-b border-m-border pb-3">
                <div className="space-y-1">
                  <MineralMetaLine label="Visiones" />
                  <h2 className="text-h2 font-bold text-m-main">
                    Ideas, análisis y criterio técnico
                  </h2>
                </div>
                <MineralLink href="/visiones">Ver todo →</MineralLink>
              </div>

              {/* Ensayo destacado en formato editorial horizontal */}
              <article className="bg-m-panel border border-m-border rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors duration-300">
                {featuredVision.hero?.imageSrc && (
                  <div className="lg:col-span-5 aspect-16/10 lg:aspect-auto bg-m-bg border-b lg:border-b-0 lg:border-r border-m-border overflow-hidden">
                    <img
                      src={featuredVision.hero.imageSrc}
                      alt={
                        featuredVision.hero.imageAlt ??
                        featuredVision.meta?.title ??
                        featuredVision.slug
                      }
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div
                  className={`${
                    featuredVision.hero?.imageSrc
                      ? "lg:col-span-7"
                      : "lg:col-span-12"
                  } p-6 md:p-8 flex flex-col justify-between gap-5`}
                >
                  <div className="space-y-3">
                    <MineralMetaLine
                      label="Destacado"
                      date={featuredVision.meta?.date}
                    />

                    <h3 className="text-h2 font-bold text-m-main leading-snug">
                      {featuredVision.meta?.title ??
                        featuredVision.hero?.title ??
                        featuredVision.slug}
                    </h3>

                    {(featuredVision.meta?.description ??
                      featuredVision.hero?.subtitle) && (
                      <p className="text-base text-m-sub leading-relaxed">
                        {featuredVision.meta?.description ??
                          featuredVision.hero?.subtitle}
                      </p>
                    )}

                    {featuredVision.meta?.tags &&
                      featuredVision.meta.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {featuredVision.meta.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-m-bg border border-m-border text-m-sub"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                  </div>

                  <div>
                    <MineralLink href={featuredVision.path}>
                      Leer ensayo completo →
                    </MineralLink>
                  </div>
                </div>
              </article>

              {/* Siguientes ensayos de Visiones (cuando haya 2 o más) */}
              {otherVisiones.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {otherVisiones.map((post) => {
                    const title =
                      post.meta?.title ?? post.hero?.title ?? post.slug;
                    const description =
                      post.meta?.description ?? post.hero?.subtitle ?? "";

                    return (
                      <article
                        key={post.slug}
                        className="bg-m-panel border border-m-border rounded-2xl p-5 md:p-6 flex flex-col justify-between gap-4 transition-colors duration-300"
                      >
                        <div className="space-y-2.5">
                          <MineralMetaLine
                            label="Visiones"
                            date={post.meta?.date}
                          />
                          <h3 className="text-h3 font-bold text-m-main leading-snug">
                            {title}
                          </h3>
                          {description && (
                            <p className="text-sm text-m-sub leading-relaxed">
                              {description}
                            </p>
                          )}
                        </div>
                        <div>
                          <MineralLink href={post.path}>
                            Leer ensayo →
                          </MineralLink>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* 2. UN POCO DE MÍ (Puente de identidad) */}
          <section className="space-y-6">
            {IntroComponent && (
              <div className="text-base md:text-lg text-m-sub leading-relaxed max-w-3xl">
                <MDXProvider components={{ a: MineralLink }}>
                  <IntroComponent />
                </MDXProvider>
              </div>
            )}

            {aboutCards.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {aboutCards.map((card) => (
                  <article
                    key={card.title}
                    className="bg-m-panel border border-m-border rounded-2xl p-5 md:p-6 space-y-3 transition-colors duration-300"
                  >
                    <MineralMetaLine label={card.eyebrow} />
                    <h3 className="text-h3 font-bold text-m-main leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-sm text-m-sub leading-relaxed">
                      {card.description}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* 3. VIAJES (Formato equilibrado y compacto) */}
          {latestViajes.length > 0 && (
            <section className="space-y-5">
              <div className="flex items-end justify-between gap-4 border-b border-m-border pb-3">
                <div className="space-y-1">
                  <MineralMetaLine label="Viajes" />
                  <h2 className="text-h2 font-bold text-m-main">
                    Notas desde el terreno
                  </h2>
                </div>
                <MineralLink href="/viajes">Ver todo →</MineralLink>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {latestViajes.map((post) => {
                  const title =
                    post.meta?.title ?? post.hero?.title ?? post.slug;
                  const description =
                    post.meta?.description ?? post.hero?.subtitle ?? "";
                  const imageSrc = post.hero?.imageSrc;
                  const imageAlt = post.hero?.imageAlt ?? title;

                  return (
                    <article
                      key={post.slug}
                      className="bg-m-panel border border-m-border rounded-2xl overflow-hidden flex flex-col sm:flex-row transition-colors duration-300"
                    >
                      {imageSrc && (
                        <div className="sm:w-40 md:w-44 shrink-0 aspect-[16/10] sm:aspect-auto bg-m-bg border-b sm:border-b-0 sm:border-r border-m-border overflow-hidden">
                          <img
                            src={imageSrc}
                            alt={imageAlt}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className="p-5 flex flex-col justify-between gap-3 flex-1">
                        <div className="space-y-2">
                          <MineralMetaLine
                            date={post.meta?.date}
                            location={post.meta?.location}
                          />

                          <h3 className="text-base md:text-lg font-bold text-m-main leading-snug line-clamp-2">
                            {title}
                          </h3>

                          {description && (
                            <p className="text-sm text-m-sub leading-relaxed line-clamp-2">
                              {description}
                            </p>
                          )}
                        </div>

                        <div>
                          <MineralLink href={post.path}>
                            Leer crónica →
                          </MineralLink>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. CIERRE: MOTOR MINERAL */}
          {showcase && (
            <section className="bg-m-panel border border-m-border border-l-4 border-l-m-accent rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                {showcase.badge && <MineralMetaLine label={showcase.badge} />}
                <h2 className="text-h3 font-bold text-m-main">
                  {showcase.title}
                </h2>
                <p className="text-sm md:text-base text-m-sub leading-relaxed">
                  {showcase.description}
                </p>
              </div>

              {showcase.ctaLabel && showcase.ctaHref && (
                <div className="shrink-0">
                  <MineralLink href={showcase.ctaHref}>
                    {showcase.ctaLabel} →
                  </MineralLink>
                </div>
              )}
            </section>
          )}
        </div>
      </SiteLayout>
    </>
  );
}
