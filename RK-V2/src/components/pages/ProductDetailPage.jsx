import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import ProductGallery from "@/components/ui/productGallery";
import { amount } from "@/lib/utils";
import { ChevronDownIcon } from "lucide-react";
import { Card, CardContent } from "../ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../ui/collapsible";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { fetchProductById, addToCart } = useStore();

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const specEntries = Object.entries(product?.specs || {});

  useEffect(() => {
    let ignore = false;
    setIsLoading(true);
    setError(null);

    fetchProductById(id)
      .then((data) => {
        if (!ignore) {
          setProduct(data);
        }
      })
      .catch((err) => {
        if (!ignore) {
          setError(err.message || "FAILED TO LOAD PRODUCT");
        }
      })
      .finally(() => {
        if (!ignore) {
          setIsLoading(false);
        }
      });
    return () => (ignore = true);
  }, [id, fetchProductById]);

  useEffect(() => {
    setQuantity(1);
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setQuantity(1);
  };

  if (isLoading) return <p>LOADING...</p>;
  if (error) return <p>ERROR: {error}</p>;

  if (!product)
    return (
      <section className="max-w-7xl mx-auto px-4 py-24 min-h-[70vh] flex flex-col items-center justify-center text-center">
        <p className="font-mono text-xs text-brand-900 uppercase tracking-widest mb-2">
          [ 404 // PRODUCT NOT FOUND ]
        </p>
        <h2 className="text-3xl font-bold mb-6">PRODUK TIDAK DITEMUKAN</h2>
        <Link to="/">
          <Button>← KEMBALI KE KATALOG</Button>
        </Link>
      </section>
    );

  return (
    <div className="max-w-7xl px-4 py-12 m-auto grid md:grid-cols-2 gap-10">
      <div className="">
        <ProductGallery images={product.image} productName={product.name} />
      </div>
      <div className="flex flex-col gap-4">
        <div className="flex gap-2 ">
          {product.tags.map((tag, index) => (
            <span
              key={index}
              className="inline-block border px-1 border-brand-accent bg-brand-700"
            >
              {tag}
            </span>
          ))}
        </div>
        <h2 className="text-3xl font-bold">{product.name}</h2>
        <span className="block text-xl font-bold">{amount(product.price)}</span>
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
  );
}
