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
