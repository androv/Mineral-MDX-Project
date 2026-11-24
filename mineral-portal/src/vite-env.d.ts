/// <reference types="vite/client" />

declare module "*.mdx" {
  import type { ComponentProps, ElementType } from "react";
  import type { HeroConfig } from "./components/mineral/layout/MineralHero";

  export interface MdxPostMeta {
    slug: string;
    section: "ideas" | "portafolio" | "viajes" | "mineral";
    title: string;
    description: string;
    date?: string;
    location?: string;
    tags?: string[];
    theme?: string;
  }

  export const meta: MdxPostMeta | undefined;
  export const hero: HeroConfig | undefined;

  const component: (props: ComponentProps<ElementType>) => JSX.Element;
  export default component;
}
