import { Button } from "./ui/button";
import { Field } from "./ui/field";
import { Input } from "./ui/input";

export default function Footer() {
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
    "KEYBOARDS",
    "SWITCHES",
    "KEYCAPS",
    "MODDING",
    "ACCESORIES",
  ];

  const stores = [
    "Web Store (rumahkeyboard.com",
    "Tokopedia Official Store",
    "Shopee Mall Official",
    "Instagram @rumahkeyboard",
  ];

  return (
    <div className="">
      <div className="bg-brand-700 border-b border-brand-accent">
        <div className="grid grid-cols-2 max-w-7xl m-auto lg:grid-cols-4 px-4">
          {feature.map((feat) => (
            <div
              className="lg:border-l first:border-0 border-brand-accent p-8"
              key={feat.id}
            >
              <h4 className="text-brand-900 font-bold">{feat.title}</h4>
              <span className="font-bold">{feat.subtitle}</span>
              <p className="text-xs">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="px-4 py-12 bg-brand-bg">
        <div className="max-w-7xl m-auto lg:grid lg:grid-cols-2 gap-8">
          <div className="">
            <div className="flex gap-2 cursor-pointer group ">
              <span className="bg-brand-800 text-brand-700 w-8 h-8 flex justify-center items-center font-bold group-hover:bg-brand-900">
                RK
              </span>
              <h1 className="text-xl font-bold leading-4">
                RUMAH <br /> KEYBOARD
              </h1>
            </div>
            <p className="text-brand-600 my-4">
              Destinasi utama mechanical keyboard, custom switch, keycaps, dan
              perlengkapan modding antusias di Indonesia.
            </p>
            <div className="">
              <span className="text-xs text-brand-600 mb-2 inline-block">
                NEWSLETTER // INFO RESTOCK & GROUP BUY
              </span>
              <Field orientation="horizontal">
                <Input type="email" placeholder="email@example.com" />
                <Button size="lg">REGISTER</Button>
              </Field>
            </div>
          </div>
          <div className="my-12 lg:grid lg:grid-cols-3 lg:gap-12">
            <div className="mb-8">
              <h5 className="font-bold mb-4">KATALOG</h5>
              <ul className="text-xs text-brand-600  flex flex-col gap-2">
                {footerLinks.map((link, index) => (
                  <li key={index}>
                    <a href="" className="hover:text-brand-900 duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mb-8">
              <h5 className="font-bold mb-4">OFFICIAL STORE</h5>
              <ul className="text-xs text-brand-600  flex flex-col gap-2">
                {stores.map((store, index) => (
                  <li key={index}>
                    <a href="" className="hover:text-brand-900 duration-200">
                      {store}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mb-8">
              <h5 className="font-bold mb-4">OPERASIONAL</h5>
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
    </div>
  );
}
