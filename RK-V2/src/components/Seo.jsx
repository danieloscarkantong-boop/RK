import { useEffect } from "react";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  getSiteOrigin,
} from "@/lib/seo";

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!content) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!href) {
    if (el) el.remove();
    return;
  }
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Manages per-route document title, meta tags, canonical URL, Open Graph,
 * Twitter Card metadata, and Schema.org JSON-LD structured data.
 */
export default function Seo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  canonicalPath = "/",
  ogType = "website",
  image = "",
  noIndex = false,
  priceAmount = null,
  priceCurrency = "IDR",
  jsonLd = null,
}) {
  const jsonLdSerialized = jsonLd ? JSON.stringify(jsonLd) : "";

  useEffect(() => {
    const origin = getSiteOrigin();
    const normalizedPath = canonicalPath.startsWith("/")
      ? canonicalPath
      : `/${canonicalPath}`;
    const canonicalUrl = `${origin}${normalizedPath}`;
    const robotsContent = noIndex ? "noindex, nofollow" : "index, follow";

    document.title = title;

    upsertMeta("name", "description", description);
    upsertMeta("name", "robots", robotsContent);
    upsertLink("canonical", canonicalUrl);

    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:locale", "id_ID");
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:image", image);

    upsertMeta(
      "property",
      "product:price:amount",
      priceAmount !== null && priceAmount !== undefined
        ? String(priceAmount)
        : "",
    );
    upsertMeta(
      "property",
      "product:price:currency",
      priceAmount !== null && priceAmount !== undefined ? priceCurrency : "",
    );

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    upsertMeta("name", "twitter:image", image);

    // Replace route-level JSON-LD blocks cleanly on navigation
    document.head
      .querySelectorAll('script[data-seo-jsonld="true"]')
      .forEach((node) => node.remove());

    if (jsonLdSerialized) {
      const parsed = JSON.parse(jsonLdSerialized);
      const schemas = Array.isArray(parsed) ? parsed : [parsed];
      for (const schema of schemas) {
        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.dataset.seoJsonld = "true";
        script.textContent = JSON.stringify(schema);
        document.head.appendChild(script);
      }
    }

    return () => {
      document.head
        .querySelectorAll('script[data-seo-jsonld="true"]')
        .forEach((node) => node.remove());
    };
  }, [
    title,
    description,
    canonicalPath,
    ogType,
    image,
    noIndex,
    priceAmount,
    priceCurrency,
    jsonLdSerialized,
  ]);

  return null;
}
