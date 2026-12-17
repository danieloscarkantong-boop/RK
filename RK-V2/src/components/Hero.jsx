import { Button } from "./ui/button";
import { MoveRight } from "lucide-react";
import { useMemo, useState, useEffect, useRef } from "react";
import { useStore } from "@/context/StoreContext";
import { amount } from "@/lib/utils";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="400" viewBox="0 0 800 400">
      <rect width="800" height="400" fill="#ffffff"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#1e1e1e" font-family="monospace" font-size="24">RUMAH KEYBOARD</text>
    </svg>`,
  );

export default function Hero() {
  const features = [
    { title: "FORM FACTOR", description: "65% / 75% / TKL" },
    { title: "PCB ARCHITECTURE", description: "HOT-SWAPPABLE" },
    { title: "AUTHENTICITY", description: "100% ORIGINAL" },
  ];

  const LABELS = ["01", "02", "03"];

  const { allProducts, isLoading, fetchProductById } = useStore();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeProduct, setActiveProduct] = useState(null);

  const requestIdRef = useRef(0);

  const topThree = useMemo(() => {
    return [...allProducts]
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
      .slice(0, 3);
  }, [allProducts]);

  async function loadFreshProduct(product) {
    if (!product?.id || typeof fetchProductById !== "function") return;
    const currentRequestId = ++requestIdRef.current;

    try {
      const freshData = await fetchProductById(product.id);
      if (currentRequestId === requestIdRef.current && freshData) {
        setActiveProduct(freshData);
      }
    } catch (err) {
      if (currentRequestId === requestIdRef.current)
        console.error("Failed to fetch product:", err);
    }
  }

  useEffect(() => {
    const firstItem = topThree[0];
    if (!firstItem?.id) return;

    setActiveProduct(firstItem);
    loadFreshProduct(firstItem);

    return () => (requestIdRef.current += 1);
  }, [topThree, fetchProductById]);

  function handleSelectProduct(index) {
    const chosen = topThree[index];
    if (!chosen) return;

    setSelectedIndex(index);
    setActiveProduct(chosen);
    loadFreshProduct(chosen);
  }

  const displayedProduct = activeProduct ?? topThree[selectedIndex];
  const heroImageSrc = displayedProduct?.image?.[0] || FALLBACK_IMAGE;

  return (
    <div className="px-4 items-center md:grid md:grid-cols-2 md:gap-4 my-4 max-w-7xl m-auto min-h-115">
      <div className="py-12">
        <div className="mb-8">
          <h2 className="font-bold text-3xl">
            PRECISION TACTILE <span className="text-brand-900">HARDWARE</span>.
          </h2>
          <p className="text-brand-600">
            Mechanical keyboard parts designed for aesthetics, build quality,
            and performance.
          </p>
        </div>
        <div className="mb-8 flex gap-4">
          <Button size="lg" variant="secondary">
            JELAJAHI KATALOG
            <MoveRight />
          </Button>
          <Button size="lg" variant="outline">
            KOLEKSI TERBARU
          </Button>
        </div>
        <div className="grid grid-cols-3 text-xs max-w-sm bg-brand-700 border border-brand-accent">
          {features.map((feature, index) => {
            const last = index === features.length - 1;

            return (
              <div key={index} className="p-2 even:border-l even:border-r">
                <span className="text-brand-600 block mb-1">
                  {feature.title}
                </span>
                <span
                  className={last ? "text-brand-900 font-bold" : "font-bold"}
                >
                  {feature.description}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="py-12 bg-brand-700 border border-brand-accent min-h-105">
        <div className="px-4">
          <div className="pb-4">
            <span className="font-bold">NEW ARRIVAL</span>
          </div>
          <div className="py-4 border-b border-t border-brand-accent">
            <div className="aspect-4/2 w-full bg-brand-bg overflow-hidden">
              <img
                src={heroImageSrc}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
                className="aspect-4/2 w-full object-cover"
                alt={displayedProduct?.name || "Featured mechanical keyboard"}
              />
            </div>
          </div>
          <div className="flex flex-col flex-start gap-4 py-4 min-h-30">
            <div className="text-left">
              <span className="font-bold inline-block text-xl mb-4 line-clamp-2">
                {displayedProduct?.name ||
                  (isLoading ? "Memuat produk unggulan..." : "Produk Unggulan")}
              </span>
              <span className="text-xs inline-block text-left">
                {displayedProduct?.tags?.length
                  ? displayedProduct.tags.join(" // ")
                  : ""}
              </span>
            </div>
            <div className="text-brand-900 font-bold">
              <span>
                {displayedProduct?.price != null
                  ? amount(displayedProduct.price)
                  : ""}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-3">
            {LABELS.map((label, index) => (
              <Button
                key={index}
                size="lg"
                onClick={() => handleSelectProduct(index)}
                className={`${selectedIndex === index ? "bg-brand-900" : ""}`}
              >
                {label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
