import type { ComponentType } from "react";
import type { HeroConfig } from "../components/molecules/MineralHero";
import type { MdxPostMeta } from "../types/mineral";

export interface MdxModule {
  default: ComponentType<any>;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
}

export interface ContentPostItem {
  section: string;
  slug: string;
  path: string;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
  Component: ComponentType<any>;
}

export const allContentModules = import.meta.glob("/src/content/**/*.mdx", {
  eager: true,
}) as Record<string, MdxModule>;

/**
 * Busca un post exacto por sección y slug (para PostPage.tsx)
 */
export function getPostBySectionAndSlug(
  section?: string,
  slug?: string,
): MdxModule | undefined {
  if (!section || !slug) return undefined;
  return allContentModules[`/src/content/${section}/${slug}.mdx`];
}

/**
 * Obtiene el index.mdx de una sección y la lista de posts ordenados por fecha
 * (para ViajesLandingPage.tsx y HomePage.tsx)
 */
export function getSectionContent(section: string) {
  let sectionDoc: MdxModule | null = null;
  const posts: ContentPostItem[] = [];
  const prefix = `/src/content/${section}/`;

  for (const [filePath, mod] of Object.entries(allContentModules)) {
    if (!filePath.startsWith(prefix)) continue;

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
      section,
      slug,
      path: `/${section}/${slug}`,
      meta: mod.meta,
      hero: mod.hero,
      Component: mod.default,
    });
  }

  posts.sort((a, b) => {
    const dateA = a.meta?.date ? Date.parse(a.meta.date) : 0;
    const dateB = b.meta?.date ? Date.parse(b.meta.date) : 0;
    return dateB - dateA;
  });

  return { sectionDoc, posts };
}
