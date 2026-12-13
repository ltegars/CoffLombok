import kolingLogo from "../../assets/icons/logo-koling.webp";

import americano from "../../assets/images/koling/americano-koling.webp";
import gulaAren from "../../assets/images/koling/kopi-susu-koling.webp";
import kopiSusu from "../../assets/images/koling/kopi-susu-gula-aren-koling.webp";
import vanilla from "../../assets/images/koling/kopi-susu-vanilla-koling.webp";
import hazelnut from "../../assets/images/koling/kopi-susu-hazelnut-koling.webp";
import saltedCaramel from "../../assets/images/koling/kopi-susu-salted-caramel-koling.webp";
import butterscotch from "../../assets/images/koling/kopi-susu-butterscotch-koling.webp";

const koling = {
  slug: "koling",
  name: "KOLING",
  slogan: "Butuh Kopi? Koling me aja !!!",
  location: "Mataram & Surrounding Areas",
  hours: "08:00–22:00",
  logo: kolingLogo,

  social: {
    instagram:
      "https://www.instagram.com/kolingme.id/?utm_source=ig_web_button_share_sheet",
    whatsapp:
      "https://api.whatsapp.com/send/?phone=6287789340204&text&type=phone_number&app_absent=0",
    tiktok:
      "https://www.tiktok.com/@kolingkopi.id?is_from_webapp=1&sender_device=pc",
  },

  menu: [
    {
      name: "Americano",
      description: "Espresso + Water",
      price: "Rp 8.000",
      image: americano,
    },
    {
      name: "Kopi Susu",
      description: "Espresso + Fresh Milk",
      price: "Rp 10.000",
      image: kopiSusu,
    },
    {
      name: "Palm Sugar",
      description: "Espresso + Palm Sugar + Fresh Milk",
      price: "Rp 12.000",
      image: gulaAren,
    },
    {
      name: "Vanilla",
      description: "Espresso + Vanilla syrup + Fresh Milk",
      price: "Rp 13.000",
      image: vanilla,
    },
    {
      name: "Hazelnut",
      description: "Espresso + Hazelnut syrup + Fresh Milk",
      price: "Rp 13.000",
      image: hazelnut,
    },
    {
      name: "Salted Caramel",
      description: "Espresso + Caramel syrup + Fresh Milk + a little salt",
      price: "Rp 13.000",
      image: saltedCaramel,
    },
    {
      name: "Butterscotch",
      description: "Espresso + Butterscotch syrup + Fresh Milk",
      price: "Rp 15.000",
      image: butterscotch,
    },
  ],
};

export default koling;
