import { MDXProvider } from "@mdx-js/react";
import { getSectionContent } from "../../lib/content";
import MineralLink from "../atoms/MineralLink";
import MineralHero from "../molecules/MineralHero";
import SeoHead from "./SeoHead";
import SiteLayout from "./SiteLayout";

export default function ViajesLandingPage() {
  const { sectionDoc, posts } = getSectionContent("viajes");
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
