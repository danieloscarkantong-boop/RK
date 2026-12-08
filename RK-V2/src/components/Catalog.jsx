import { Card, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Field } from "./ui/field";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useState, useEffect, useMemo } from "react";
import { useStore } from "../context/StoreContext";
import { amount } from "@/lib/utils";
import { Link } from "react-router";

const categories = ["ALL", "KEYBOARD", "SWITCH", "KEYCAPS", "ACCESORIES"];
export default function Catalog() {
  const {
    products,
    isLoading,
    fetchProductsByCategory,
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
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [isFetchingCategory, setIsFetchingCategory] = useState(false);

  useEffect(() => {
    if (selectedCategory === "ALL") {
      setCategoryProducts(products);
    }
  }, [products, selectedCategory]);

  async function handleSelectProduct(category) {
    setSeclectedCategory(category);
    setIsFetchingCategory(true);

    try {
      const data = await fetchProductsByCategory(category);
      console.log("category response:", category, data);
      setCategoryProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("FAILED TO FILTER BY CATEGORY", err);
      setCategoryProducts([]);
    } finally {
      setIsFetchingCategory(false);
    }
  }

  //category count

  const categoryCounts = useMemo(() => {
    const counts = { ALL: products.length };

    for (const item of products) {
      const key = item.category?.trim().toUpperCase();
      if (key) {
        counts[key] = (counts[key] || 0) + 1;
      }
    }

    return counts;
  }, [products]);

  if (isLoading && categoryProducts.length === 0) {
    return <p>LOADING...</p>;
  }

  return (
    <div className="px-4 py-12 max-w-7xl m-auto">
      <div className="">
        <div className="md:flex justify-between">
          <h2 className="text-3xl font-bold mb-4">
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
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button
                size="lg"
                disabled={isSearching}
                onClick={() => setSearchQuery(searchQuery.trim())}
              >
                Search
              </Button>
            </Field>
          </div>
        </div>
        {isFetchingCategory || isSearching ? (
          <p>{isSearching ? "SEARCHING PRODUCT..." : "UPDATING CATEGORY"}</p>
        ) : categoryProducts.length === 0 ? (
          <div className="h-[50vh] flex flex-col gap-3 items-center justify-center">
            <p className="font-bold text-xl">
              <span className="text-brand-900">//</span> {selectedCategory} IS
              {searchQuery.trim()
                ? `NO RESUKLTS FOR "${searchQuery.trim().toLowerCase()}"`
                : `${selectedCategory} IS NOT READY`}
            </p>
            {searchQuery.trim() && (
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() => setSearchQuery("")}
              >
                Reset Search
              </Button>
            )}
          </div>
        ) : (
          <div className="py-8 grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))]">
            {categoryProducts.map((product) => (
              <Card key={product.id} className={`group `}>
                <Link to={`/product/${product.id}`}>
                  <img
                    src={product.image[0]}
                    alt={product.name}
                    className="cursor-pointer aspect-4/3 object-cover w-full group-hover:scale-110 transition-transform"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <CardHeader className={``}>
                    <div className="flex flex-wrap gap-1">
                      {product.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-brand-bg border border-brand-accent text-xs px-1"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link to={`/product/${product.id}`}>
                      <CardTitle
                        className={`text-lg font-bold group-hover:text-brand-900 line-clamp-2`}
                      >
                        {product.name}
                      </CardTitle>
                    </Link>
                  </CardHeader>
                  <div className="mt-auto px-4">
                    <span className="font-bold">{amount(product.price)}</span>
                  </div>
                </div>
                <CardFooter className={`mt-auto`}>
                  <Button
                    size="lg"
                    className={`w-full`}
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product, 1);
                    }}
                  >
                    + CART
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
      {!isFetchingCategory &&
        !isSearching &&
        (currentPage > 1 || hasNextPage) && (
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
    </div>
  );
}
