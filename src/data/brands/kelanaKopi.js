import kelanaKopiLogo from "../../assets/icons/logo-kelana-kopi.webp";

import americanoKopling from "../../assets/images/kopling/americano-kopling.webp";
import kopiSusuKopling from "../../assets/images/kopling/kopi-susu-kopling.webp";
import gulaArenKopling from "../../assets/images/kopling/gula-aren-kopling.webp";
import vanillaKopling from "../../assets/images/kopling/vanilla-kopling.webp";
import hazelnutKopling from "../../assets/images/kopling/hazelnut-kopling.webp";
import saltedCaramelKopling from "../../assets/images/kopling/salted-caramel-kopling.webp";
import butterscotchKopling from "../../assets/images/kopling/butterscotch-kopling.webp";

const kelanaKopi = {
  slug: "kelana-kopi",
  name: "KELANA KOPI",
  slogan: "Biarkan Kopiku saja yang berkelana, hatimu jangan.",
  location: "Mataram & Surrounding Areas",
  hours: "10:00–18:00",
  logo: kelanaKopiLogo,

  social: {
    instagram:
      "https://www.instagram.com/kelanakopi.idn?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==&igsi=ZDNlZDc0MzIxNw==",
    whatsapp:
      "https://api.whatsapp.com/send/?phone=6281999205599&text&type=phone_number&app_absent=0",
    tiktok: "#",
  },

  menu: [
    {
      name: "Americano",
      description: "Espresso + Water",
      price: "Rp 8.000",
      image: americanoKopling,
    },
    {
      name: "Kopi Susu",
      description: "Espresso + Fresh Milk",
      price: "Rp 10.000",
      image: kopiSusuKopling,
    },
    {
      name: "Palm Sugar",
      description: "Espresso + Palm Sugar + Fresh Milk",
      price: "Rp 12.000",
      image: gulaArenKopling,
    },
    {
      name: "Vanilla",
      description: "Espresso + Vanilla syrup + Fresh Milk",
      price: "Rp 13.000",
      image: vanillaKopling,
    },
    {
      name: "Hazelnut",
      description: "Espresso + Hazelnut syrup + Fresh Milk",
      price: "Rp 13.000",
      image: hazelnutKopling,
    },
    {
      name: "Salted Caramel",
      description: "Espresso + Caramel syrup + Fresh Milk + a little salt",
      price: "Rp 13.000",
      image: saltedCaramelKopling,
    },
    {
      name: "Butterscotch",
      description: "Espresso + Butterscotch syrup + Fresh Milk",
      price: "Rp 15.000",
      image: butterscotchKopling,
    },
  ],
};

export default kelanaKopi;
