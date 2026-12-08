import fs from "node:fs/promises";
import path from "node:path";
import type { ComponentType } from "react";
import type { HeroConfig } from "../components/molecules/MineralHero";
import type { MdxPostMeta } from "../types/mineral";

export interface LoadedMdxPage {
  section: string;
  slug: string;
  filePath: string;
  meta?: MdxPostMeta;
  hero?: HeroConfig;
  Component: ComponentType<any>;
}

const CONTENT_DIR = path.resolve(process.cwd(), "src/content");
const SAFE_SEGMENT = /^[a-z0-9-]+$/i;

export async function loadMdxPage(
  section: string,
  slug: string,
): Promise<LoadedMdxPage | null> {
  if (!SAFE_SEGMENT.test(section) || !SAFE_SEGMENT.test(slug)) {
    return null;
  }

  const targetFile = path.join(CONTENT_DIR, section, `${slug}.mdx`);

  try {
    await fs.access(targetFile);
  } catch {
    return null;
  }

  // Importa el módulo MDX compilado en el servidor (incluye `default`, `meta` y `hero`)
  const mod = await import(/* @vite-ignore */ targetFile);

  return {
    section,
    slug,
    filePath: targetFile,
    meta: mod.meta,
    hero: mod.hero,
    Component: mod.default,
  };
}
