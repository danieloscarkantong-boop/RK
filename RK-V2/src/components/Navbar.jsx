import { Button } from "./ui/button";
import { ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { useStore } from "@/context/StoreContext";
import { Trash2 } from "lucide-react";
import { amount } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "KEYBOARDS", to: "/#catalog", category: "KEYBOARD" },
  { label: "SWITCHES", to: "/#catalog", category: "SWITCH" },
  { label: "KEYCAPS", to: "/#catalog", category: "KEYCAPS" },
  { label: "MODDING", to: "/#modding", category: null },
  { label: "ACCESORIES", to: "/#catalog", category: "ACCESORIES" },
];

export default function Navbar() {
  const {
    cart,
    totalItem,
    subtotal,
    updateCartQuantity,
    removeFromCart,
    logout,
    currentUser,
    setSelectedCategory,
    setCurrentPage,
  } = useStore();

  const navigate = useNavigate();

  const handleNavClick = (category) => {
    if (category) {
      setSelectedCategory(category);
      setCurrentPage(1);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="sticky top-0 z-10 border-b border-brand-accent bg-brand-bg">
      <div className="flex justify-between  p-4 items-center max-w-7xl m-auto">
        <Link to="/" aria-label="Rumah Keyboard Home">
          <div className="flex gap-2 cursor-pointer group">
            <span className="bg-brand-800 text-brand-700 w-8 h-8 flex justify-center items-center font-bold group-hover:bg-brand-900">
              RK
            </span>
            <span className="text-xl font-bold leading-4">
              RUMAH <br /> KEYBOARD
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="font-bold">
                <Link
                  to={item.to}
                  onClick={() => handleNavClick(item.category)}
                  className="hover:underline duration-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-2 items-center">
          {!currentUser ? (
            <Link to="/login">
              <Button variant="outline">Login</Button>
            </Link>
          ) : currentUser.role?.toLowerCase() === "admin" ? (
            <Link
              to="/admin"
              className="border border-brand-800 bg-brand-700 px-3 py-1 font-bold hover:border-inherit hover:bg-brand-900 hover:text-brand-700 "
            >
              Admin
            </Link>
          ) : (
            <Link
              to="/profile"
              className="border border-brand-800 bg-brand-700 px-3 py-1 font-bold hover:border-inherit hover:bg-brand-900 hover:text-brand-700 "
            >
              {currentUser.name}
            </Link>
          )}
          <Drawer direction="right">
            <DrawerTrigger
              aria-label={`Keranjang belanja, ${totalItem} produk`}
              className="bg-brand-800 items-center gap-2 p-1 flex rounded-xs text-brand-700 hover:bg-brand-900 duration-200"
            >
              <ShoppingCart data-icon="inline-end" />
              <span className="text-xs bg-brand-900 w-4 h-4 flex justify-center items-center">
                {totalItem}
              </span>
            </DrawerTrigger>
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>KERANJANG BELANJA</DrawerTitle>
                <DrawerDescription>{totalItem} produk</DrawerDescription>
              </DrawerHeader>
              <div className="flex-1 overflow-y-auto p-4">
                {cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center border-brand-accent p-6 text-center text-xs font-bold">
                    <p>
                      <span className="text-brand-900">//</span> KERANJANG MASIH
                      KOSONG
                    </p>
                  </div>
                ) : (
                  <ul className="grid gap-4">
                    {cart.map((item) => (
                      <li key={item.id} className="flex flex-col border">
                        <div className="flex border-b p-4 gap-4">
                          <img
                            src={item.image}
                            alt={item.name}
                            loading="lazy"
                            decoding="async"
                            className="h-24 aspect-square object-cover"
                          />

                          <div className="flex flex-col gap-4">
                            <p className="font-bold line-clamp-2 text-brand-900">
                              {item.name}
                            </p>
                            <span className="font-bold">
                              {amount(item.price)}
                            </span>
                            <div className="flex items-center">
                              <Button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(item.id, item.quantity - 1)
                                }
                              >
                                -
                              </Button>
                              <span className="h-8 w-8 flex items-center justify-center">
                                {item.quantity}
                              </span>
                              <Button
                                onClick={() =>
                                  updateCartQuantity(item.id, item.quantity + 1)
                                }
                              >
                                +
                              </Button>
                              <Button
                                type="button"
                                size="icon"
                                variant="ghost"
                                onClick={() => removeFromCart(item.id)}
                              >
                                <Trash2 data-icon="inline-end" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <DrawerFooter>
                {cart.length > 0 && (
                  <div className="flex justify-between font-bold">
                    <span>SUB TOTAL</span>
                    <span className="text-brand-900">{amount(subtotal)}</span>
                  </div>
                )}

                {cart.length > 0 && <Button>CHECKOUT</Button>}
                <DrawerClose render={<Button variant="secondary" />}>
                  Close
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
      <nav
        aria-label="Product categories"
        className="bg-brand-700 p-4 border-b lg:hidden border-brand-accent"
      >
        <ul className="flex text-center font-bold justify-evenly  ">
          {NAV_ITEMS.map((item) => (
            <li key={item.label} className="text-xs ">
              <Link
                to={item.to}
                onClick={() => handleNavClick(item.category)}
                className="hover:underline duration-300"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
