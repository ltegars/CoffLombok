import kupiKitaLogo from "../../assets/icons/logo-kupi-kita.webp";

import americano from "../../assets/images/kupiKita/americano-kupi-kita.webp";
import kopiSusu from "../../assets/images/kupiKita/kopi-susu-kupi-kita.webp";
import vanillaLatte from "../../assets/images/kupiKita/vanilla-latte-kupi-kita.webp";
import americanoPeach from "../../assets/images/kupiKita/americano-peach-kupi-kita.webp";
import brownSugar from "../../assets/images/kupiKita/brown-sugar-kupi-kita.webp";
import saltedCaramel from "../../assets/images/kupiKita/salted-caramel-kupi-kita.webp";
import KupiKita from "../../assets/images/kupiKita/kupi-kita-kupi-kita.webp";
import matcha from "../../assets/images/kupiKita/matcha-kupi-kita.webp";
import butterscotch from "../../assets/images/kupiKita/butterscotch-kupi-kita.webp";
import darkChocolate from "../../assets/images/kupiKita/dark-chocolate-kupi-kita.webp";
const kupiKita = {
  slug: "kupi-kita",
  name: "KUPI KITA",
  slogan: "Kupi Kita Lombok",
  office:
    "Outlet: Jl. Sriwijaya No.76, Cilinaya, Kec. Cakranegara, Kota Mataram",
  location: "Mataram • Lombok Barat • Lombok Tengah • Lombok Timur",
  hours: "09:00–21:00",
  logo: kupiKitaLogo,

  social: {
    instagram:
      "https://www.instagram.com/kupikita24?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==&igsi=ZDNlZDc0MzIxNw==",
    whatsapp:
      "https://api.whatsapp.com/send/?phone=6287793987635&text&type=phone_number&app_absent=0",
    tiktok:
      "https://www.tiktok.com/@kupikitalombok?is_from_webapp=1&sender_device=pc",
  },

  menu: [
    {
      name: "Americano",
      description: "Espresso + Water",
      price: "Rp 8.000",
      image: americano,
    },
    {
      name: "Americano Peach",
      description: "Espresso + Fresh Peach + Water",
      price: "Rp 8.000",
      image: americanoPeach,
    },
    {
      name: "Kopi Susu",
      description: "Espresso + Fresh Milk",
      price: "Rp 10.000",
      image: kopiSusu,
    },
    {
      name: "Brown Sugar",
      description: "Espresso + Palm Sugar + Fresh Milk",
      price: "Rp 12.000",
      image: brownSugar,
    },
    {
      name: "Vanilla Latte",
      description: "Espresso + Vanilla syrup + Fresh Milk",
      price: "Rp 13.000",
      image: vanillaLatte,
    },
    {
      name: "Salted Caramel",
      description: "Espresso + Caramel syrup + Fresh Milk + a little salt",
      price: "Rp 13.000",
      image: saltedCaramel,
    },
    {
      name: "Kupi Kita",
      description: "Espresso + Hazelnut syrup + Fresh Milk",
      price: "Rp 13.000",
      image: KupiKita,
    },
    {
      name: "Matcha",
      description: "Espresso + Matcha powder + Fresh Milk",
      price: "Rp 13.000",
      image: matcha,
    },
    {
      name: "Dark Chocolate",
      description: "Espresso + Dark Chocolate + Fresh Milk",
      price: "Rp 14.000",
      image: darkChocolate,
    },
    {
      name: "Butterscotch",
      description: "Espresso + Butterscotch syrup + Fresh Milk",
      price: "Rp 16.000",
      image: butterscotch,
    },
  ],
};

export default kupiKita;
