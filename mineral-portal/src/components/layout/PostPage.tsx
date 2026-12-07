import { MDXProvider } from "@mdx-js/react";
import { useEffect, useState, type ComponentType } from "react";
import { useParams } from "react-router-dom";
import type { MdxPostMeta } from "../../types/mineral";
import MineralHero, { type HeroConfig } from "../atoms/MineralHero";
import MineralLink from "../atoms/MineralLink";
import { MineralComponents } from "../MineralComponents";
import SeoHead from "./SeoHead";
import SiteLayout from "./SiteLayout";

interface MdxModule {
  default: ComponentType<any>;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
}

// Descubre automáticamente cualquier archivo en src/content/:section/:slug.mdx
const MDX_MODULES = import.meta.glob<MdxModule>("/src/content/**/*.mdx");

export default function PostPage() {
  const { section = "viajes", slug } = useParams();
  const [mod, setMod] = useState<MdxModule | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "not-found">(
    "loading",
  );

  useEffect(() => {
    if (!slug) {
      setStatus("not-found");
      return;
    }

    const key = `/src/content/${section}/${slug}.mdx`;
    const loader = MDX_MODULES[key];

    if (!loader) {
      setMod(null);
      setStatus("not-found");
      return;
    }

    setStatus("loading");
    loader()
      .then((loaded) => {
        setMod(loaded);
        setStatus("ready");
      })
      .catch(() => {
        setMod(null);
        setStatus("not-found");
      });
  }, [section, slug]);

  if (status === "loading") {
    return (
      <SiteLayout>
        <div className="bg-m-panel border border-m-border rounded-2xl p-8 text-m-sub">
          Cargando contenido...
        </div>
      </SiteLayout>
    );
  }

  if (status === "not-found" || !mod) {
    return (
      <SiteLayout>
        <div className="bg-m-panel border border-m-border rounded-2xl p-8 text-m-main">
          <h1 className="text-h2 font-bold mb-3">Contenido no encontrado</h1>
          <p className="text-m-sub mb-6">
            No se encontró el archivo{" "}
            <code>{`src/content/${section}/${slug}.mdx`}</code>.
          </p>
          <MineralLink href="/viajes/hottarakashi-onsen">
            Ir a Hottarakashi Onsen
          </MineralLink>
        </div>
      </SiteLayout>
    );
  }

  const PostContent = mod.default;

  return (
    <>
      <SeoHead meta={mod.meta} imageSrc={mod.hero?.imageSrc} />
      <SiteLayout hero={mod.hero ? <MineralHero data={mod.hero} /> : undefined}>
        <MDXProvider components={MineralComponents}>
          <PostContent />
        </MDXProvider>
      </SiteLayout>
    </>
  );
}
