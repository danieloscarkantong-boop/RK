import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";
import { toast } from "sonner";

const StoreContext = createContext();

const PRODUCTS_API_URL =
  "https://6b0baa354c1437f1e5144458.mockapi.io/api/v1/products";

const USERS_API_URL =
  "https://6b0baa354c1437f1e5144458.mockapi.io/api/v1/users";

const CART_STORAGE_KEY = "RK_STORE_CART";
const USER_STORAGE_KEY = "RK_CURRENT_USER";

export function StoreProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Auth state synced with localStorage
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = window.localStorage.getItem(USER_STORAGE_KEY);
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem(
          USER_STORAGE_KEY,
          JSON.stringify(currentUser),
        );
      } else {
        window.localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {}
  }, [currentUser]);

  // user handler
  const login = useCallback(async (email, password) => {
    const response = await fetch(USERS_API_URL);
    if (!response.ok) throw new Error("FAILED TO FETCH USERS");

    const users = await response.json();
    const matchedUser = users.find(
      (u) =>
        u.email?.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password,
    );

    if (!matchedUser) {
      toast.error("Invalid email or password");
      return null;
    }

    const { password: _, ...safeUser } = matchedUser;
    setCurrentUser(safeUser);
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    const checkRes = await fetch(USERS_API_URL);
    if (checkRes.ok) {
      const existingUsers = await checkRes.json();
      const exist = existingUsers.some(
        (u) => u.email?.toLowerCase() === email.trim().toLowerCase(),
      );
      if (exist) {
        toast.error("Email is already registered");
        return null;
      }
    }
    const response = await fetch(USERS_API_URL, {
      method: "POST",
      headers: { "content-Type": "application/json" },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password,
        role: "user",
      }),
    });

    if (!response.ok) throw new Error("Failed to register user");

    const createdUser = await response.json();
    const { password: _, ...safeUser } = createdUser;
    setCurrentUser(safeUser);
    toast.success(`Account created for ${safeUser.name}`);
    return safeUser;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    toast.success("Logged out");
  }, []);

  // Fetch full catalog for accurate category counts
  const fetchAllProducts = useCallback(async () => {
    try {
      const response = await fetch(PRODUCTS_API_URL);
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const data = await response.json();
      setAllProducts(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load full catalog counts", err);
    }
  }, []);

  // Fetch all products (kept for compatibility / admin refresh)
  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch(PRODUCTS_API_URL);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }
      const data = await response.json();
      const list = Array.isArray(data) ? data : [];

      setAllProducts(list);
      setProducts(list);
    } catch (err) {
      setError(err.message || "FAILED TO LOAD PRODUCTS");
      setProducts([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllProducts();
  }, [fetchAllProducts]);

  // Fetch product based on id
  const fetchProductById = useCallback(async (productId) => {
    if (!productId) return null;

    const response = await fetch(`${PRODUCTS_API_URL}/${productId}`);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }
    return response.json();
  }, []);

  // Cart state synced with localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!savedCart) return [];
      const parsed = JSON.parse(savedCart);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = useCallback((product, quantity = 1) => {
    if (!product?.id || quantity < 1) return;

    setCart((prev) => {
      const existing = prev.find(
        (item) => String(item.id) === String(product.id),
      );
      if (existing) {
        return prev.map((item) =>
          String(item.id) === String(product.id)
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          sku: product.sku,
          name: product.name,
          price: Number(product.price) || 0,
          image: Array.isArray(product.image)
            ? product.image[0]
            : product.image,
          quantity,
        },
      ];
    });
    toast.success(`${product.name} added to cart`, {
      className:
        "border border-brand-900 bg-brand-800 text-brand-700 rounded-none",
    });
  }, []);

  const updateCartQuantity = useCallback((productId, nextQty) => {
    setCart((prev) =>
      nextQty <= 0
        ? prev.filter((item) => String(item.id) !== String(productId))
        : prev.map((item) =>
            String(item.id) === String(productId)
              ? { ...item, quantity: nextQty }
              : item,
          ),
    );
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) =>
      prev.filter((item) => String(item.id) !== String(productId)),
    );
  }, []);

  const totalItem = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  );

  // CRUD
  const createProduct = useCallback(async (newProduct) => {
    const response = await fetch(PRODUCTS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });
    if (!response.ok) throw new Error("Failed to create product");

    const created = await response.json();
    setProducts((prev) => [created, ...prev]);
    setAllProducts((prev) => [created, ...prev]);
    toast.success(`${created.name} created succesfully`);
    return created;
  }, []);

  const updateProduct = useCallback(async (id, updatedFileds) => {
    const response = await fetch(`${PRODUCTS_API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedFileds),
    });
    if (!response.ok) {
      toast.error("Failed to update product");
      throw new Error(`Update failed with status ${response.status}`);
    }

    const savedProduct = await response.json();
    setProducts((prev) =>
      prev.map((item) =>
        String(item.id) === String(id) ? savedProduct : item,
      ),
    );
    setAllProducts((prev) =>
      prev.map((item) =>
        String(item.id) === String(id) ? savedProduct : item,
      ),
    );
    toast.success(`${savedProduct.name} updated succesfully`);
    return savedProduct;
  }, []);

  const deleteProduct = useCallback(async (id) => {
    const response = await fetch(`${PRODUCTS_API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete product");

    setProducts((prev) =>
      prev.filter((item) => String(item.id) !== String(id)),
    );
    setAllProducts((prev) =>
      prev.filter((item) => String(item.id) !== String(id)),
    );
    toast.success("Product deleted");
  }, []);

  // Search, category & pagination
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const ITEMS_PER_PAGE = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [hasNextPage, setHasNextPage] = useState(false);

  const fetchPaginatedProducts = useCallback(
    async ({ page = 1, search = "", category = "ALL" } = {}) => {
      setIsSearching(true);
      setError(null);
      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(ITEMS_PER_PAGE),
        });

        if (search.trim()) {
          params.set("search", search.trim());
        }
        if (category && category !== "ALL") {
          params.set("category", category.toLowerCase());
        }

        const res = await fetch(`${PRODUCTS_API_URL}?${params.toString()}`);

        if (res.status === 404) {
          setHasNextPage(false);
          return [];
        }

        if (!res.ok) throw new Error("Failed to fetch paginated products");

        const data = await res.json();
        const rawList = Array.isArray(data) ? data : [];

        const list =
          category && category !== "ALL"
            ? rawList.filter(
                (item) =>
                  item.category?.trim().toUpperCase() ===
                  category.trim().toUpperCase(),
              )
            : rawList;

        const totalMatching = allProducts.filter((item) => {
          const matchesCategory =
            !category ||
            category === "ALL" ||
            item.category?.trim().toUpperCase() ===
              category.trim().toUpperCase();

          const matchesSearch =
            !search.trim() ||
            item.name?.toLowerCase().includes(search.trim().toLowerCase());

          return matchesCategory && matchesSearch;
        }).length;

        setHasNextPage(
          totalMatching >= 11 && page * ITEMS_PER_PAGE < totalMatching,
        );
        return list;
      } catch (err) {
        console.error("fetch paginated error", err);
        setError(err.message || "FAILED TO LOAD PRODUCTS");
        setHasNextPage(false);
        return [];
      } finally {
        setIsSearching(false);
        setIsLoading(false);
      }
    },
    [allProducts],
  );

  useEffect(() => {
    let ignore = false;

    const timer = setTimeout(async () => {
      const list = await fetchPaginatedProducts({
        page: currentPage,
        search: searchQuery,
        category: selectedCategory,
      });
      if (ignore) return;
      setProducts(list);
    }, 450);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [currentPage, searchQuery, selectedCategory, fetchPaginatedProducts]);

  return (
    <StoreContext.Provider
      value={{
        products,
        allProducts,
        isLoading,
        error,
        fetchProducts,
        fetchAllProducts,
        fetchProductById,
        updateCartQuantity,
        removeFromCart,
        totalItem,
        subtotal,
        cart,
        addToCart,
        login,
        logout,
        register,
        currentUser,
        createProduct,
        updateProduct,
        deleteProduct,
        searchQuery,
        setSearchQuery,
        isSearching,
        currentPage,
        setCurrentPage,
        hasNextPage,
        selectedCategory,
        setSelectedCategory,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
