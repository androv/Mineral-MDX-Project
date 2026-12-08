import { MDXProvider } from "@mdx-js/react";
import type { ComponentType } from "react";
import type { MdxPostMeta } from "../../types/mineral";
import MineralHero, { type HeroConfig } from "../atoms/MineralHero";
import MineralLink from "../atoms/MineralLink";
import MineralMetaLine from "../atoms/MineralMetaline";
import SeoHead from "./SeoHead";
import SiteLayout from "./SiteLayout";

interface MdxModule {
  default: ComponentType<any>;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
}

interface VisionPostItem {
  slug: string;
  path: string;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
}

const rawModules = import.meta.glob("/src/content/visiones/*.mdx", {
  eager: true,
}) as Record<string, MdxModule>;

function parseVisionesFolder() {
  let sectionDoc: MdxModule | null = null;
  const posts: VisionPostItem[] = [];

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
      path: `/visiones/${slug}`,
      meta: mod.meta,
      hero: mod.hero,
    });
  }

  posts.sort((a, b) => {
    const dateA = a.meta?.date ? Date.parse(a.meta.date) : 0;
    const dateB = b.meta?.date ? Date.parse(b.meta.date) : 0;
    return dateB - dateA;
  });

  return { sectionDoc, posts };
}

export default function VisionesLandingPage() {
  const { sectionDoc, posts } = parseVisionesFolder();
  const IntroComponent = sectionDoc?.default;

  return (
    <>
      <SeoHead meta={sectionDoc?.meta} imageSrc={sectionDoc?.hero?.imageSrc} />

      <SiteLayout
        activePath="/visiones"
        hero={
          sectionDoc?.hero ? <MineralHero data={sectionDoc.hero} /> : undefined
        }
      >
        {IntroComponent && (
          <div className="mb-10 text-base md:text-lg text-m-sub leading-relaxed max-w-3xl">
            <MDXProvider components={{ a: MineralLink }}>
              <IntroComponent />
            </MDXProvider>
          </div>
        )}

        <section id="ensayos" className="space-y-6">
          {posts.map((post) => {
            const title = post.meta?.title ?? post.hero?.title ?? post.slug;
            const description =
              post.meta?.description ?? post.hero?.subtitle ?? "";
            const tags = post.meta?.tags?.slice(0, 4) ?? [];

            return (
              <article
                key={post.slug}
                className="bg-m-panel border border-m-border rounded-2xl p-6 md:p-7 space-y-4 transition-colors duration-300"
              >
                <MineralMetaLine label="Visiones" date={post.meta?.date} />

                <h2 className="text-h2 font-bold text-m-main leading-snug">
                  {title}
                </h2>

                {description && (
                  <p className="text-base text-m-sub leading-relaxed">
                    {description}
                  </p>
                )}

                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-m-bg border border-m-border text-m-sub"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2">
                  <MineralLink href={post.path}>Leer ensayo →</MineralLink>
                </div>
              </article>
            );
          })}
        </section>
      </SiteLayout>
    </>
  );
}
