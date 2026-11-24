import { useEffect } from "react";
import type { MdxPostMeta } from "../../types/mineral";

interface SeoHeadProps {
  meta?: MdxPostMeta;
  imageSrc?: string;
}

function upsertMeta(
  attrName: "name" | "property",
  attrValue: string,
  content: string,
) {
  let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector(
    'link[rel="canonical"]',
  ) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export default function SeoHead({ meta, imageSrc }: SeoHeadProps) {
  useEffect(() => {
    if (!meta) return;

    document.title = `${meta.title} | Andrés Rojas V.`;
    upsertMeta("name", "description", meta.description);
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:type", "article");

    if (imageSrc) {
      upsertMeta("property", "og:image", imageSrc);
    }

    const canonicalUrl = `${window.location.origin}/${meta.section}/${meta.slug}`;
    upsertCanonical(canonicalUrl);

    const jsonLdId = "mineral-jsonld-article";
    let scriptEl = document.getElementById(
      jsonLdId,
    ) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement("script");
      scriptEl.id = jsonLdId;
      scriptEl.type = "application/ld+json";
      document.head.appendChild(scriptEl);
    }

    scriptEl.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: meta.title,
      description: meta.description,
      datePublished: meta.date,
      url: canonicalUrl,
      ...(imageSrc ? { image: imageSrc } : {}),
      ...(meta.location
        ? {
            contentLocation: {
              "@type": "Place",
              name: meta.location,
            },
          }
        : {}),
    });
  }, [meta, imageSrc]);

  return null;
}
