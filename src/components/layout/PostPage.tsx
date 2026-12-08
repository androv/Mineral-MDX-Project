import { MDXProvider } from "@mdx-js/react";
import { useParams } from "react-router-dom";
import { getPostBySectionAndSlug } from "../../lib/content";
import { MineralComponents } from "../MineralComponents";
import MineralHero from "../molecules/MineralHero";
import SeoHead from "./SeoHead";
import SiteLayout from "./SiteLayout";

export default function PostPage() {
  const { section, slug } = useParams();
  const mod = getPostBySectionAndSlug(section, slug);

  if (!mod) {
    // Tu vista actual de "No encontrado"
    return (
      <SiteLayout>
        <div className="bg-m-panel border border-m-border rounded-2xl p-8 text-m-main">
          <h1 className="text-h2 font-bold mb-3">Contenido no encontrado</h1>
          <p className="text-m-sub">No existe una entrada para esta ruta.</p>
        </div>
      </SiteLayout>
    );
  }

  const PostContent = mod.default;

  return (
    <>
      <SeoHead meta={mod.meta} imageSrc={mod.hero?.imageSrc} />
      <SiteLayout
        hero={
          mod.hero ? (
            <MineralHero data={mod.hero} date={mod.meta?.date} />
          ) : undefined
        }
      >
        <MDXProvider components={MineralComponents}>
          <PostContent />
        </MDXProvider>
      </SiteLayout>
    </>
  );
}
