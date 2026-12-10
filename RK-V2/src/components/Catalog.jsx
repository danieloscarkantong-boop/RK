import { Card, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Field } from "./ui/field";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useMemo } from "react";
import { useStore } from "../context/StoreContext";
import { amount } from "@/lib/utils";
import { Link } from "react-router";

const categories = ["ALL", "KEYBOARD", "SWITCH", "KEYCAPS", "ACCESORIES"];

export default function Catalog() {
  const {
    products,
    allProducts,
    isLoading,
    addToCart,
    searchQuery,
    setSearchQuery,
    isSearching,
    currentPage,
    setCurrentPage,
    hasNextPage,
    selectedCategory,
    setSelectedCategory,
  } = useStore();

  // Compute badge counts from the full catalog so counts don't drop when filtered
  const categoryCounts = useMemo(() => {
    const counts = { ALL: allProducts.length };

    for (const item of allProducts) {
      const key = item.category?.trim().toUpperCase();
      if (key) {
        counts[key] = (counts[key] || 0) + 1;
      }
    }

    return counts;
  }, [allProducts]);

  if (isLoading && products.length === 0) {
    return <p>LOADING...</p>;
  }

  return (
    <section
      id="catalog"
      aria-labelledby="catalog-heading"
      className="px-4 py-12 max-w-7xl m-auto"
    >
      <div>
        <div className="md:flex justify-between">
          <h2 id="catalog-heading" className="text-3xl font-bold mb-4">
            <span className="text-brand-900">//</span>KATALOG UTAMA
          </h2>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-1">
              {categories.map((category) => {
                const count = categoryCounts[category] ?? 0;
                return (
                  <Button
                    key={category}
                    size="lg"
                    onClick={() => {
                      setSelectedCategory(category);
                      setCurrentPage(1);
                    }}
                    aria-pressed={selectedCategory === category}
                    className={`${selectedCategory === category ? "bg-brand-900" : ""}`}
                  >
                    {category} <span>({count})</span>
                  </Button>
                );
              })}
            </div>
            <Field orientation="horizontal">
              <Input
                type="search"
                aria-label="Cari produk keyboard, switch, atau keycaps"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <Button
                size="lg"
                disabled={isSearching}
                onClick={() => {
                  setSearchQuery(searchQuery.trim());
                  setCurrentPage(1);
                }}
              >
                Search
              </Button>
            </Field>
          </div>
        </div>

        {isSearching ? (
          <p className="py-8">SEARCHING PRODUCT...</p>
        ) : products.length === 0 ? (
          <div className="h-[50vh] flex flex-col gap-3 items-center justify-center">
            <p className="font-bold text-xl">
              <span className="text-brand-900">//</span>{" "}
              {searchQuery.trim()
                ? `NO RESULTS FOR "${searchQuery.trim().toLowerCase()}"`
                : `${selectedCategory} IS NOT READY`}
            </p>
            {searchQuery.trim() && (
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
              >
                Reset Search
              </Button>
            )}
          </div>
        ) : (
          <div className="py-8 grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))]">
            {products.map((product) => (
              <article key={product.id} className="contents">
                <Card className="group">
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image?.[0]}
                      alt={product.name}
                      loading="lazy"
                      decoding="async"
                      className="cursor-pointer aspect-4/3 object-cover w-full group-hover:scale-110 transition-transform"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <CardHeader>
                      <div className="flex flex-wrap gap-1">
                        {product.tags?.map((tag, index) => (
                          <span
                            key={index}
                            className="bg-brand-bg border border-brand-accent text-xs px-1"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Link to={`/product/${product.id}`}>
                        <CardTitle className="text-lg font-bold group-hover:text-brand-900 line-clamp-2">
                          {product.name}
                        </CardTitle>
                      </Link>
                    </CardHeader>
                    <div className="mt-auto px-4">
                      <span className="font-bold">{amount(product.price)}</span>
                    </div>
                  </div>
                  <CardFooter className="mt-auto">
                    <Button
                      size="lg"
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(product, 1);
                      }}
                    >
                      + CART
                    </Button>
                  </CardFooter>
                </Card>
              </article>
            ))}
          </div>
        )}
      </div>

      {!isSearching && (currentPage > 1 || hasNextPage) && (
        <div className="mt-6 flex items-center justify-between border-t border-brand-900 pt-4 font-mono text-xs uppercase">
          <span>Page {currentPage}</span>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={currentPage <= 1 || isSearching}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
            >
              Prev
            </Button>

            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={!hasNextPage || isSearching}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
