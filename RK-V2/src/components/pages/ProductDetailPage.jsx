import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import ProductGallery from "@/components/ui/productGallery";
import Seo from "@/components/Seo";
import { amount } from "@/lib/utils";
import { SITE_NAME, getSiteOrigin, truncateDescription } from "@/lib/seo";
import { ChevronDownIcon } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { allProducts, fetchProductById, addToCart } = useStore();

  const cachedProduct = useMemo(
    () => allProducts.find((item) => String(item.id) === String(id)) || null,
    [allProducts, id],
  );

  const [fetchedState, setFetchedState] = useState({
    id: null,
    product: null,
    error: null,
  });
  const [quantityState, setQuantityState] = useState({ id, value: 1 });

  const quantity = quantityState.id === id ? quantityState.value : 1;
  const setQuantity = (updater) => {
    setQuantityState((prev) => {
      const currentValue = prev.id === id ? prev.value : 1;
      const nextValue =
        typeof updater === "function" ? updater(currentValue) : updater;
      return { id, value: nextValue };
    });
  };

  useEffect(() => {
    if (cachedProduct || !id) return;

    let ignore = false;
    fetchProductById(id)
      .then((data) => {
        if (!ignore) {
          setFetchedState({ id, product: data, error: null });
        }
      })
      .catch((err) => {
        if (!ignore) {
          setFetchedState({
            id,
            product: null,
            error: err.message || "FAILED TO LOAD PRODUCT",
          });
        }
      });

    return () => {
      ignore = true;
    };
  }, [id, cachedProduct, fetchProductById]);

  const product =
    cachedProduct ?? (fetchedState.id === id ? fetchedState.product : null);
  const error = cachedProduct
    ? null
    : fetchedState.id === id
      ? fetchedState.error
      : null;
  const isLoading = !cachedProduct && fetchedState.id !== id;
  const specEntries = Object.entries(product?.specs || {});

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setQuantity(1);
  };

  if (isLoading)
    return (
      <>
        <Seo
          title={`Memuat Produk — ${SITE_NAME}`}
          canonicalPath={`/product/${id}`}
        />
        <p className="max-w-7xl mx-auto px-4 py-12">LOADING...</p>
      </>
    );

  if (error || !product)
    return (
      <>
        <Seo
          title={`Produk Tidak Ditemukan — ${SITE_NAME}`}
          description="Produk yang Anda cari tidak tersedia di katalog Rumah Keyboard."
          canonicalPath={`/product/${id}`}
          noIndex
        />
        <section className="max-w-7xl mx-auto px-4 py-24 min-h-[70vh] flex flex-col items-center justify-center text-center">
          <p className="font-mono text-xs text-brand-900 uppercase tracking-widest mb-2">
            [ {error ? "ERROR" : "404"} // PRODUCT NOT FOUND ]
          </p>
          <h1 className="text-3xl font-bold mb-6">PRODUK TIDAK DITEMUKAN</h1>
          <Link to="/">
            <Button>← KEMBALI KE KATALOG</Button>
          </Link>
        </section>
      </>
    );

  const origin = getSiteOrigin();
  const productUrl = `${origin}/product/${product.id || id}`;
  const productImages = Array.isArray(product.image)
    ? product.image.filter(Boolean)
    : product.image
      ? [product.image]
      : [];
  const primaryImage = productImages[0] || "";
  const productDescription = truncateDescription(
    product.desc ||
      `Beli ${product.name}${product.category ? ` (${product.category})` : ""} harga ${amount(product.price)} di Rumah Keyboard. 100% original.`,
  );

  const productSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      image: productImages,
      description: productDescription,
      sku: product.sku || String(product.id || id),
      category: product.category || "Mechanical Keyboard Hardware",
      brand: {
        "@type": "Brand",
        name: SITE_NAME,
      },
      offers: {
        "@type": "Offer",
        url: productUrl,
        priceCurrency: "IDR",
        price: Number(product.price) || 0,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${origin}/`,
        },
        ...(product.category
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: product.category,
                item: `${origin}/#catalog`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: product.category ? 3 : 2,
          name: product.name,
          item: productUrl,
        },
      ],
    },
  ];

  return (
    <article className="max-w-7xl px-4 py-12 m-auto">
      <Seo
        title={`${product.name} — ${SITE_NAME}`}
        description={productDescription}
        canonicalPath={`/product/${product.id || id}`}
        ogType="product"
        image={primaryImage}
        priceAmount={product.price}
        jsonLd={productSchemas}
      />

      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 font-mono text-xs uppercase text-brand-600"
      >
        <Link to="/" className="hover:text-brand-900 hover:underline">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        {product.category && (
          <>
            <Link
              to="/#catalog"
              className="hover:text-brand-900 hover:underline"
            >
              {product.category}
            </Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span className="font-bold text-brand-900 line-clamp-1">
          {product.name}
        </span>
      </nav>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="">
          <ProductGallery images={product.image} productName={product.name} />
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2 ">
            {(product.tags || []).map((tag, index) => (
              <span
                key={index}
                className="inline-block border px-1 border-brand-accent bg-brand-700"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <span className="block text-xl font-bold">
            {amount(product.price)}
          </span>
        <div className="flex w-full">
          <Button className={`flex-1`} size="lg" onClick={handleAddToCart}>
            ADD TO CART
          </Button>
          <div className="flex items-center">
            <Button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              disabled={quantity <= 1}
              aria-label="decrease quantity"
              size="lg"
              className={`aspect-square`}
            >
              -
            </Button>
            <span className="h-8 w-8 flex items-center justify-center">
              {quantity}
            </span>
            <Button
              type="button"
              onClick={() => setQuantity((prev) => prev + 1)}
              aria-label="increase quantity"
              size="lg"
              className={`aspect-square`}
            >
              +
            </Button>
          </div>
        </div>
        <Card className="">
          <CardContent className="">
            <Collapsible className="border border-brand-accent data-[state=open]:bg-muted">
              <CollapsibleTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  className="group flex w-full items-center justify-between font-mono font-bold uppercase"
                >
                  <span>Product details</span>
                  <ChevronDownIcon className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                </Button>
              </CollapsibleTrigger>

              <CollapsibleContent className="flex flex-col items-start gap-2 px-4 pb-4 pt-2 ">
                <div>{product.desc}</div>
              </CollapsibleContent>
            </Collapsible>
          </CardContent>
        </Card>
        <Card className="">
          <CardContent className="">
            <Collapsible className="border border-brand-accent data-[state=open]:bg-muted">
              <CollapsibleTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  className="group flex w-full items-center justify-between font-mono font-bold uppercase"
                >
                  <span>Specs</span>
                  <ChevronDownIcon className="h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="px-4 pb-4 pt-2 font-mono text-xs">
                {specEntries.length === 0 ? (
                  <p className="text-brand-900/60 uppercase">
                    No specifications listed.
                  </p>
                ) : (
                  <dl className="divide-y divide-brand-accent/40 border border-brand-accent">
                    {specEntries.map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-start justify-between gap-4 px-3 py-2"
                      >
                        <dt className="font-bold uppercase text-brand-900/70">
                          {key}
                        </dt>
                        <dd className="text-right font-semibold text-brand-900">
                          {String(value)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </CollapsibleContent>
            </Collapsible>
          </CardContent>
        </Card>
        </div>
      </div>
    </article>
  );
}
