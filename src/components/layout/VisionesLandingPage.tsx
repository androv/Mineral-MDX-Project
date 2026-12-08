import { MDXProvider } from "@mdx-js/react";
import { getSectionContent } from "../../lib/content";
import MineralLink from "../atoms/MineralLink";
import MineralHero from "../molecules/MineralHero";
import MineralMetaLine from "../molecules/MineralMetaline";
import SeoHead from "./SeoHead";
import SiteLayout from "./SiteLayout";

export default function VisionesLandingPage() {
  const { sectionDoc, posts } = getSectionContent("visiones");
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
