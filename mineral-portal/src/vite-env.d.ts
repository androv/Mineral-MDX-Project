/// <reference types="vite/client" />

declare module "*.mdx" {
  import type { ComponentProps, ElementType } from "react";
  const component: (props: ComponentProps<ElementType>) => JSX.Element;
  export default component;
}
