import { useState, useEffect } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { amount } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const CATEGORIES = ["KEYBOARD", "SWITCHES", "KEYCAPS", "MODDING", "ACCESORIES"];

const CATEGORY_SKU_PREFIX = {
  KEYBOARD: "RK-KB",
  SWITCHES: "RK-SW",
  KEYCAPS: "RK-KC",
  MODDING: "RK-MD",
  ACCESORIES: "RK-AC",
};

const EMPTY_FORM = {
  sku: "",
  name: "",
  category: "KEYBOARD",
  price: "",
  tagsText: "",
  imagesText: "",
  desc: "",
  specRows: [{ key: "Layout", value: "" }],
};

function generateSku(category) {
  const prefix =
    CATEGORY_SKU_PREFIX[category?.toUpperCase()] ||
    `RK-${(category || "PR").slice(0, 2).toUpperCase()}`;
  return `${prefix}-${Date.now()}`;
}

function productToForm(product) {
  const specsEntries = Object.entries(product.specs || {});
  return {
    sku: product.sku || "",
    name: product.name || "",
    category: product.category || "KEYBOARD",
    price: String(product.price ?? ""),
    tagsText: Array.isArray(product.tags) ? product.tags.join(", ") : "",
    imagesText: Array.isArray(product.image)
      ? product.image.join(", ")
      : product.image || "",
    desc: product.desc || "",
    specRows:
      specsEntries.length > 0
        ? specsEntries.map(([key, value]) => ({ key, value: String(value) }))
        : [{ key: "", value: "" }],
  };
}

function formToPayload(form, existingProduct = null) {
  const tags = form.tagsText
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const image = form.imagesText
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean);

  const specs = form.specRows.reduce((acc, row) => {
    const k = row.key.trim();
    if (k) acc[k] = row.value.trim();
    return acc;
  }, {});

  const normalizedCategory = form.category.trim().toUpperCase();

  return {
    sku: existingProduct?.sku || generateSku(normalizedCategory),
    name: form.name.trim(),
    category: form.category.trim().toUpperCase(),
    price: Number(form.price) || 0,
    tags,
    image,
    desc: form.desc.trim(),
    specs,
    createdAt: existingProduct?.createAt || new Date().toISOString(),
  };
}

export default function AdminDashboardPage() {
  const {
    products,
    isLoading,
    currentUser,
    logout,
    createProduct,
    updateProduct,
    deleteProduct,
    searchQuery,
    setSearchQuery,
    isSearching,
  } = useStore();

  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    return () => {
      setSearchQuery("");
    };
  }, [setSearchQuery]);

  const [productToDelete, setProductToDelete] = useState(null);

  const filteredProducts = products.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.name?.toLowerCase().includes(q) ||
      item.sku?.toLowerCase().includes(q) ||
      item.category?.toLowerCase().includes(q)
    );
  });

  const resetForm = () => {
    setEditingProduct(null);
    setForm(EMPTY_FORM);
  };

  const startEdit = (product) => {
    setEditingProduct(product);
    setForm(productToForm(product));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSpecChange = (index, field, val) => {
    setForm((prev) => ({
      ...prev,
      specRows: prev.specRows.map((row, i) =>
        i === index ? { ...row, [field]: val } : row,
      ),
    }));
  };

  const addSpecRow = () => {
    setForm((prev) => ({
      ...prev,
      specRows: [...prev.specRows, { key: "", value: "" }],
    }));
  };

  const removeSpecRow = (index) => {
    setForm((prev) => ({
      ...prev,
      specRows: prev.specRows.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const parsedTags = form.tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const parsedImages = form.imagesText
      .split(",")
      .map((url) => url.trim())
      .filter(Boolean);

    const hasEmptySpec = form.specRows.some(
      (row) => !row.key.trim() || !row.value.trim(),
    );

    if (
      !form.category.trim() ||
      !form.name.trim() ||
      form.price === "" ||
      Number(form.price) < 0 ||
      parsedTags.length === 0 ||
      parsedImages.length === 0 ||
      !form.desc.trim() ||
      form.specRows.length === 0 ||
      hasEmptySpec
    ) {
      toast.error("Please fill in all required product fields and specs.");
      return;
    }

    setIsSaving(true);
    try {
      const payload = formToPayload(form, editingProduct);
      if (editingProduct) {
        await updateProduct(editingProduct.id, payload);
      } else {
        await createProduct(payload);
      }
      resetForm();
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Delete "${product.name}" (${product.sku})? This removes it from MockAPI.`,
    );
    if (!confirmed) return;

    setDeletingId(product.id);
    try {
      await deleteProduct(product.id);
      if (String(editingProduct?.id) === String(product.id)) {
        resetForm();
      }
    } finally {
      setDeletingId(null);
    }
  };

  const confirmDeleteProduct = async () => {
    if (!productToDelete) return;

    const target = productToDelete;
    setDeletingId(target.id);
    setProductToDelete(null);

    try {
      await deleteProduct(target.id);
      if (String(editingProduct?.id) === String(target.id)) {
        resetForm();
      }
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="">
      <header className="border-b border-brand-accent bg-brand-700 px-4 py-4 sm:px-8">
        <div className="mx-auto  flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="text-brand-800">
            <p className="text-xs uppercase">ADMIN CONSOLE</p>
            <h1 className="text-xl font-bold uppercase sm:text-2xl">
              Inventory
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs uppercase">
            <span className="hidden opacity-80 sm:inline">
              {currentUser?.name || "Admin"}
            </span>
            <Link to="/">Storefront</Link>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" size="" className={`font-bold`}>
                  Logout
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="rounded-none! border-brand-900! font-mono">
                <AlertDialogHeader>
                  <AlertDialogTitle className="text-sm font-bold uppercase tracking-wider">
                    Confirm Logout
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-xs">
                    Are you sure you want to end your current session?
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter className="gap-2 sm:space-x-0">
                  <AlertDialogCancel className="rounded-none border-brand-900 bg-transparent text-xs font-bold uppercase text-brand-900 hover:bg-brand-800 hover:text-brand-700 hover:border-none">
                    Cancel
                  </AlertDialogCancel>
                  <AlertDialogAction
                    onClick={logout}
                    className="rounded-none border border-red-700 bg-red-700 text-xs font-bold uppercase text-white hover:bg-red-800"
                  >
                    Logout
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 sm:px-8 lg:grid-cols-12">
        {/* Create / Edit Form */}
        <section className="border border-brand-accent p-5 lg:col-span-5 bg-brand-700">
          <div className="mb-4 flex items-center justify-between border-b border-brand-acacent pb-3">
            <h2 className="text-sm font-bold uppercase tracking-wider">
              {editingProduct
                ? `Edit Product (#${editingProduct.id})`
                : "Add New Product"}
            </h2>
            {editingProduct && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-bold uppercase underline"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="sku" className="font-bold uppercase">
                  SKU (Auto)
                </Label>
                <Input
                  id="sku"
                  readOnly
                  value={
                    editingProduct
                      ? editingProduct.sku
                      : `${CATEGORY_SKU_PREFIX[form.category] || "RK-PR"}-<TIMESTAMP`
                  }
                  onChange={(e) => setForm({ ...form, sku: e.target.value })}
                  className="cursor-not-allowed rounded-none border-brand-accent bg-transparent"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="category" className="font-bold uppercase">
                  Category *
                </Label>
                <select
                  id="category"
                  required
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="h-9 w-full border border-brand-accent bg-brand-700 px-2.5 text-xs font-bold uppercase"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="name" className="font-bold uppercase">
                Product Name *
              </Label>
              <Input
                id="name"
                required
                placeholder="AULA F75 PRO"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-none border-brand-accent bg-transparent"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="price" className="font-bold uppercase">
                Price (IDR) *
              </Label>
              <Input
                id="price"
                type="number"
                min="0"
                required
                placeholder="849000"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="rounded-none border-brand-accent bg-transparent"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="tags" className="font-bold uppercase">
                Tags (comma-separated) *
              </Label>
              <Input
                id="tags"
                required
                placeholder="75%, TRI-MODE, PRE-BUILT"
                value={form.tagsText}
                onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                className="rounded-none border-brand-accent bg-transparent"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="images" className="font-bold uppercase">
                Image URLs (comma-separated) *
              </Label>
              <Input
                id="images"
                required
                placeholder="https://example.com/1.webp, https://example.com/2.webp"
                value={form.imagesText}
                onChange={(e) =>
                  setForm({ ...form, imagesText: e.target.value })
                }
                className="rounded-none border-brand-accent bg-transparent"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="desc" className="font-bold uppercase">
                Description *
              </Label>
              <textarea
                id="desc"
                rows={3}
                required
                placeholder="Product description..."
                value={form.desc}
                onChange={(e) => setForm({ ...form, desc: e.target.value })}
                className="w-full border border-brand-accent bg-transparent p-2.5 text-xs focus:outline-none"
              />
            </div>

            {/* Key-Value Specs Editor */}
            <div className="space-y-2 border-t border-brand-accent/20 pt-3">
              <div className="flex items-center justify-between">
                <span className="font-bold uppercase">Specs *</span>
                <button
                  type="button"
                  onClick={addSpecRow}
                  className="text-[11px] font-bold uppercase underline"
                >
                  + Add Spec
                </button>
              </div>

              {form.specRows.map((row, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <Input
                    required
                    placeholder="Layout"
                    value={row.key}
                    onChange={(e) =>
                      handleSpecChange(idx, "key", e.target.value)
                    }
                    className="h-8 rounded-none border-brand-accent bg-transparent text-xs"
                  />
                  <Input
                    required
                    placeholder="75% Compact"
                    value={row.value}
                    onChange={(e) =>
                      handleSpecChange(idx, "value", e.target.value)
                    }
                    className="h-8 rounded-none border-brand-accent bg-transparent text-xs"
                  />
                  {form.specRows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeSpecRow(idx)}
                      className="border border-brand-accent px-2 py-1 text-xs font-bold hover:bg-brand-900 hover:text-white"
                      aria-label="Remove spec"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>

            <Button
              type="submit"
              disabled={isSaving}
              className="mt-2 w-full rounded-none border border-brand-accent bg-brand-900 text-xs font-bold uppercase tracking-widest text-white hover:bg-transparent hover:text-brand-900"
            >
              {isSaving
                ? "Saving..."
                : editingProduct
                  ? "Update Product"
                  : "Create Product"}
            </Button>
          </form>
        </section>

        {/* Products List */}
        <section className="lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-bold uppercase tracking-wider">
              Products ({filteredProducts.length})
            </h2>
            <Input
              placeholder="Search SKU, name, category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="max-w-xs rounded-none border-brand-accent bg-transparent text-xs"
            />
          </div>

          {isLoading ? (
            <p className="border border-brand-accent p-6 text-xs uppercase">
              Loading catalog...
            </p>
          ) : filteredProducts.length === 0 ? (
            <p className="border border-brand-accent p-6 text-xs uppercase">
              No matching products found.
            </p>
          ) : (
            <div className=" flex flex-col gap-2 border-brand-accent">
              {filteredProducts.map((product) => {
                const thumb = Array.isArray(product.image)
                  ? product.image[0]
                  : product.image;

                return (
                  <div
                    key={product.id}
                    className="flex flex-col border border-brand-accent justify-between gap-4 p-4 bg-brand-700 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3.5">
                      {thumb && (
                        <img
                          src={thumb}
                          alt={product.name}
                          className="h-14 w-14 shrink-0 border border-brand-accent object-cover"
                        />
                      )}
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase opacity-75">
                          <span>{product.sku}</span>
                          <span>//</span>
                          <span>{product.category}</span>
                        </div>
                        <p className="text-sm font-bold uppercase">
                          {product.name}
                        </p>
                        <p className="text-xs font-semibold">
                          {amount(product.price)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size=""
                        onClick={() => startEdit(product)}
                      >
                        Edit
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={deletingId === product.id}
                        onClick={() => setProductToDelete(product)}
                        className="rounded-none border-red-700 text-xs font-bold uppercase text-red-700 hover:bg-red-700 hover:text-white"
                      >
                        {deletingId === product.id ? "Deleting..." : "Delete"}
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <AlertDialog
        open={Boolean(productToDelete)}
        onOpenChange={(open) => {
          if (!open) setProductToDelete(null);
        }}
      >
        <AlertDialogContent className="rounded-none border border-brand-900 bg-brand-800 font-mono text-brand-900">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-sm font-bold uppercase tracking-wider">
              Confirm Product Deletion
            </AlertDialogTitle>
            <AlertDialogDescription className="text-xs text-brand-900/80">
              Delete{" "}
              <span className="font-bold text-brand-900">
                {productToDelete?.name}
              </span>{" "}
              ({productToDelete?.sku})? This permanently removes it from
              MockAPI.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="gap-2 sm:space-x-0">
            <AlertDialogCancel className="rounded-none text-brand-800 border-brand-800 bg-transparent text-xs font-bold uppercase  hover:bg-brand-800">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDeleteProduct}
              className="rounded-none border border-red-700 bg-red-700 text-xs font-bold uppercase text-white hover:bg-red-800"
            >
              Delete Product
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
