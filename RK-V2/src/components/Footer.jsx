import { Link } from "react-router";
import { useStore } from "@/context/StoreContext";
import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { Input } from "./ui/input";

export default function Footer() {
  const { setSelectedCategory, setCurrentPage } = useStore();

  const feature = [
    {
      id: 1,
      title: "01 // ORIGINAL",
      subtitle: "100% PRODUK RESMI",
      desc: "Kurasi langsung dari brand & distributor terpercaya.",
    },
    {
      id: 2,
      title: "02 // PACKAGING",
      subtitle: "PROTEKSAI GANDA",
      desc: "Bubble wrap tebal & kardus pelindung tiap paket.",
    },
    {
      id: 3,
      title: "03 // DISPATCH",
      subtitle: "KIRIM SETIAP HARI",
      desc: "Same-day & instant courier untuk area Jakarta.",
    },
    {
      id: 4,
      title: "04 // SUPPORT",
      subtitle: "KONSULTASI BUILD",
      desc: "Bantuan pemilihian switch, plate, & modding",
    },
  ];

  const footerLinks = [
    { label: "KEYBOARDS", to: "/#catalog", category: "KEYBOARD" },
    { label: "SWITCHES", to: "/#catalog", category: "SWITCH" },
    { label: "KEYCAPS", to: "/#catalog", category: "KEYCAPS" },
    { label: "MODDING", to: "/#modding", category: null },
    { label: "ACCESORIES", to: "/#catalog", category: "ACCESORIES" },
  ];

  const stores = [
    {
      label: "Web Store (rumahkeyboard.com)",
      href: "/",
      external: false,
    },
    {
      label: "Tokopedia Official Store",
      href: "https://www.tokopedia.com",
      external: true,
    },
    {
      label: "Shopee Mall Official",
      href: "https://shopee.co.id",
      external: true,
    },
    {
      label: "Instagram @rumahkeyboard",
      href: "https://www.instagram.com/rumahkeyboard",
      external: true,
    },
  ];

  const handleCategoryClick = (category) => {
    if (category) {
      setSelectedCategory(category);
      setCurrentPage(1);
    }
  };

  return (
    <footer className="">
      <div className="bg-brand-700 border-b border-brand-accent">
        <div className="grid grid-cols-2 max-w-7xl m-auto lg:grid-cols-4 px-4">
          {feature.map((feat) => (
            <div
              className="lg:border-l first:border-0 border-brand-accent p-8"
              key={feat.id}
            >
              <h2 className="text-brand-900 font-bold">{feat.title}</h2>
              <span className="font-bold">{feat.subtitle}</span>
              <p className="text-xs">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="px-4 py-12 bg-brand-bg">
        <div className="max-w-7xl m-auto lg:grid lg:grid-cols-2 gap-8">
          <div className="">
            <Link to="/" className="inline-flex gap-2 cursor-pointer group">
              <span className="bg-brand-800 text-brand-700 w-8 h-8 flex justify-center items-center font-bold group-hover:bg-brand-900">
                RK
              </span>
              <span className="text-xl font-bold leading-4">
                RUMAH <br /> KEYBOARD
              </span>
            </Link>
            <p className="text-brand-600 my-4">
              Destinasi utama mechanical keyboard, custom switch, keycaps, dan
              perlengkapan modding antusias di Indonesia.
            </p>
            <form
              aria-label="Newsletter subscription"
              onSubmit={(e) => e.preventDefault()}
              className=""
            >
              <span className="text-xs text-brand-600 mb-2 inline-block">
                NEWSLETTER // INFO RESTOCK & GROUP BUY
              </span>
              <Field orientation="horizontal">
                <Input
                  type="email"
                  aria-label="Alamat email newsletter"
                  placeholder="email@example.com"
                />
                <Button type="submit" size="lg">
                  REGISTER
                </Button>
              </Field>
            </form>
          </div>
          <div className="my-12 lg:grid lg:grid-cols-3 lg:gap-12">
            <div className="mb-8">
              <h3 className="font-bold mb-4">KATALOG</h3>
              <ul className="text-xs text-brand-600  flex flex-col gap-2">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={() => handleCategoryClick(link.category)}
                      className="hover:text-brand-900 duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mb-8">
              <h3 className="font-bold mb-4">OFFICIAL STORE</h3>
              <ul className="text-xs text-brand-600  flex flex-col gap-2">
                {stores.map((store) => (
                  <li key={store.label}>
                    {store.external ? (
                      <a
                        href={store.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-brand-900 duration-200"
                      >
                        {store.label}
                      </a>
                    ) : (
                      <Link
                        to={store.href}
                        className="hover:text-brand-900 duration-200"
                      >
                        {store.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mb-8">
              <h3 className="font-bold mb-4">OPERASIONAL</h3>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-brand-600">
                  JAKARTA, INDONESIA
                </span>
                <span className="text-xs text-brand-600">SENIN - SABTU</span>
                <span className="text-xs text-brand-600">
                  09:00 - 17:00 WIB
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
