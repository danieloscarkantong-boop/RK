import Hero from "../Hero";
import Catalog from "../Catalog";
import Information from "../Information";
import Seo from "../Seo";
import { useStore } from "@/context/StoreContext";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  getSiteOrigin,
} from "@/lib/seo";

export default function HomePage() {
  const { allProducts } = useStore();
  const origin = getSiteOrigin();
  const firstProduct = allProducts?.[0];
  const featuredImage = Array.isArray(firstProduct?.image)
    ? firstProduct.image[0]
    : firstProduct?.image || "";

  const homeSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Store",
      name: SITE_NAME,
      url: `${origin}/`,
      description: DEFAULT_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jakarta",
        addressCountry: "ID",
      },
      openingHours: "Mo-Sa 09:00-17:00",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${origin}/`,
    },
  ];

  return (
    <>
      <Seo
        title={DEFAULT_TITLE}
        description={DEFAULT_DESCRIPTION}
        canonicalPath="/"
        image={featuredImage}
        jsonLd={homeSchemas}
      />
      <Hero />
      <Catalog />
      <Information />
    </>
  );
}
