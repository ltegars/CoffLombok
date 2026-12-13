import ngopiYukLogo from "../../assets/icons/logo-ngopi-yuk.webp";

import americano from "../../assets/images/ngopiYuk/americano-ngopi-yuk.webp";
import belgianChocolate from "../../assets/images/ngopiYuk/belgian-chocolate-ngopi-yuk.webp";
import butterscotch from "../../assets/images/ngopiYuk/butterscotch-ngopi-yuk.webp";
import cappucino from "../../assets/images/ngopiYuk/cappucino-ngopi-yuk.webp";
import gulaAren from "../../assets/images/ngopiYuk/gula-aren-ngopi-yuk.webp";
import mochalatte from "../../assets/images/ngopiYuk/mochalatte-ngopi-yuk.webp";
import susuGulaAren from "../../assets/images/ngopiYuk/susu-gula-aren-ngopi-yuk.webp";
import ujiMatcha from "../../assets/images/ngopiYuk/uji-matcha-ngopi-yuk.webp";
import cendolJadul from "../../assets/images/ngopiYuk/cendol-jadul-ngopi-yuk.webp";
import { CgTrending } from "react-icons/cg";

const ngopiYuk = {
  slug: "ngopi-yuk",
  name: "NGOPI YUK",
  slogan:
    "Jalan Kemana Hari Ini. Franchise Kopi Keliling Anti Ribet Dekatkan Rasa Segarkan Suasana",
  location: "Mataram & Surrounding Areas",
  hours: "08:00–22:00",
  logo: ngopiYukLogo,

  social: {
    instagram:
      "https://www.instagram.com/ngopiyukofficial?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==&igsi=ZDNlZDc0MzIxNw==",
    whatsapp:
      "https://api.whatsapp.com/send?phone=6285172355242&text=Hai%20Kak,%20Saya%20dapat%20info%20dari%20Instagram,%20minta%20info%20paket%20usaha%20selengkapnya&fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAafHkOcwg9b2j3s5k5sd10-fkiEDcmiKd-Od-kMXvifpN13HHaPibTVRRMDpKQ_aem_GlLZXnZu6H5omR2gCWhoPA ",
    tiktok: "#",
  },

  menu: [
    {
      name: "Es Kopi Americano",
      description: "Espresso + Water",
      price: "Rp 8.000",
      image: americano,
    },
    {
      name: "Es Kopi Palm Sugar",
      description: "Espresso + Fresh Milk",
      price: "Rp 10.000",
      image: gulaAren,
    },
    {
      name: "Cappucino",
      description: "Espresso + Palm Sugar + Fresh Milk",
      price: "Rp 10.000",
      image: cappucino,
    },
    {
      name: "Es Kopi Susu Palm Sugar",
      description: "Espresso + Vanilla syrup + Fresh Milk",
      price: "Rp 12.000",
      image: susuGulaAren,
    },
    {
      name: "Mochalatte",
      description: "Espresso + Hazelnut syrup + Fresh Milk",
      price: "Rp 12.000",
      image: mochalatte,
    },
    {
      name: "Butterscotch",
      description: "Espresso + Caramel syrup + Fresh Milk + a little salt",
      price: "Rp 12.000",
      image: butterscotch,
    },
    {
      name: "Es Uji Matcha",
      description: "Espresso + Butterscotch syrup + Fresh Milk",
      price: "Rp 13.000",
      image: ujiMatcha,
    },
    {
      name: "Es Kopi Cendol Jadul",
      description: "Espresso + Butterscotch syrup + Fresh Milk",
      price: "Rp 14.000",
      image: cendolJadul,
    },
    {
      name: "Es Belgian Chocolate",
      description: "Espresso + Butterscotch syrup + Fresh Milk",
      price: "Rp 14.000",
      image: belgianChocolate,
    },
  ],
};

export default ngopiYuk;
