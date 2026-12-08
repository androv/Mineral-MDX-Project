import { MDXProvider } from "@mdx-js/react";
import { type ComponentType } from "react";
import type { MdxPostMeta } from "../../types/mineral";
import MineralHero, { type HeroConfig } from "../atoms/MineralHero";
import MineralLink from "../atoms/MineralLink";
import SeoHead from "./SeoHead";
import SiteLayout from "./SiteLayout";

interface MdxModule {
  default: ComponentType<any>;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
}

interface TravelPostItem {
  slug: string;
  path: string;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
}

const rawModules = import.meta.glob("/src/content/viajes/*.mdx", {
  eager: true,
}) as Record<string, MdxModule>;

function parseViajesFolder() {
  let sectionDoc: MdxModule | null = null;
  const posts: TravelPostItem[] = [];

  for (const [filePath, mod] of Object.entries(rawModules)) {
    const fileName =
      filePath
        .split("/")
        .pop()
        ?.replace(/\.mdx$/, "") ?? "";
    if (!fileName) continue;

    if (fileName === "index" || fileName === "_index") {
      sectionDoc = mod;
      continue;
    }

    const slug = mod.meta?.slug ?? fileName;
    posts.push({
      slug,
      path: `/viajes/${slug}`,
      meta: mod.meta,
      hero: mod.hero,
    });
  }

  // Ordenar por fecha descendente si existe `meta.date`
  posts.sort((a, b) => {
    const dateA = a.meta?.date ? Date.parse(a.meta.date) : 0;
    const dateB = b.meta?.date ? Date.parse(b.meta.date) : 0;
    return dateB - dateA;
  });

  return { sectionDoc, posts };
}

export default function ViajesLandingPage() {
  const { sectionDoc, posts } = parseViajesFolder();
  const IntroComponent = sectionDoc?.default;

  return (
    <>
      <SeoHead meta={sectionDoc?.meta} imageSrc={sectionDoc?.hero?.imageSrc} />

      <SiteLayout
        hero={
          sectionDoc?.hero ? <MineralHero data={sectionDoc.hero} /> : undefined
        }
      >
        {IntroComponent && (
          <div className="mb-10">
            <MDXProvider components={{ a: MineralLink }}>
              <IntroComponent />
            </MDXProvider>
          </div>
        )}

        <section id="cronicas" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => {
              const title = post.meta?.title ?? post.hero?.title ?? post.slug;
              const description =
                post.meta?.description ?? post.hero?.subtitle ?? "";
              const imageSrc = post.hero?.imageSrc;
              const imageAlt = post.hero?.imageAlt ?? title;

              return (
                <article
                  key={post.slug}
                  className="bg-m-panel border border-m-border rounded-2xl overflow-hidden flex flex-col justify-between transition-colors duration-300"
                >
                  <div>
                    {imageSrc && (
                      <div className="aspect-16/10 bg-m-bg border-b border-m-border overflow-hidden">
                        <img
                          src={imageSrc}
                          alt={imageAlt}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    <div className="p-5 md:p-6 space-y-3">
                      {(post.meta?.location || post.meta?.date) && (
                        <p className="text-xs font-mono uppercase tracking-wider text-m-accent">
                          {[post.meta?.location, post.meta?.date]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      )}

                      <h2 className="text-h3 font-bold text-m-main leading-snug">
                        {title}
                      </h2>

                      {description && (
                        <p className="text-sm md:text-base text-m-sub leading-relaxed">
                          {description}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 md:px-6 pb-5 md:pb-6 pt-2">
                    <MineralLink href={post.path}>Leer crónica</MineralLink>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </SiteLayout>
    </>
  );
}
