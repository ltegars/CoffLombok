import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react"

import kopling from "../../../assets/images/kopling/brand-kopling.webp";
import logoKopling from "../../../assets/icons/logo-kopling.svg";
import logoKupiKita from "../../../assets/icons/logo-kupi-kita.svg";
import logoEcm from "../../../assets/icons/logo-ecm.svg";
import logoKoling from "../../../assets/icons/logo-koling.svg";
import logoNgopiYuk from "../../../assets/icons/logo-ngopi-yuk.svg";
import logoKelanaKopi from "../../../assets/icons/logo-kopling.svg";

const brands = [
  {
    logo: logoKopling,
    name: "Kopling",
    description: "Local coffee experience in Lombok.",
    image: kopling,
    slug: "kopling",
  },
  {
    logo: logoKupiKita,
    name: "Kupi Kita",
    description: "Fresh coffee, made on the move.",
    image: kopling,
    slug: "kupi-kita",
  },
  {
    logo: logoEcm,
    name: "Ecm Jalan Jalan",
    description: "A unique mobile coffee experience.",
    image: kopling,
    slug: "ecm-jalan-jalan",
  },
  {
    logo: logoKoling,
    name: "Koling",
    description: "Local coffee with a modern touch.",
    image: kopling,
    slug: "koling",
  },
  {
    logo: logoNgopiYuk,
    name: "Ngopi Yuk",
    description: "Discover new flavors around Lombok.",
    image: kopling,
    slug: "ngopi-yuk",
  },
  {
    logo: logoKelanaKopi,
    name: "Kelana Kopi",
    description: "Coffee, bikes, and exploration.",
    image: kopling,
    slug: "kelana-kopi",
  },
];

function FeaturedBrands() {
  return (
    <section id="brands" className="bg-[#F6F3EF] py-24">
      <div className="mx-auto w-full max-w-300 px-6">
        {/* Heading */}
        <div className="mb-12 flex flex-col items-center">
          <span className="text-xs font-semibold uppercase tracking-[1.5px] text-[#EC0000]">
            Featured Brands
          </span>

          <h2 className="mt-3 text-4xl font-bold text-[#1A1A1A]">
            Discover Lombok's Coffee Bikes
          </h2>

          <p className="mt-4 max-w-300 text-base leading-7 text-[#666666]">
            Meet the local coffee brands bringing great coffee around Lombok,
            one ride at a time.
          </p>
        </div>

        {/* Brand Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {brands.map((brand) => (
            <article
              key={brand.slug}
              className="overflow-hidden rounded-2xl border border-black/10 bg-white"
            >
              <img
                src={brand.image}
                alt={brand.name}
                className="h-55 w-full object-cover"
              />

              <div className="flex p-6 gap-3">
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className=" h-8 w-8 object-cover"
                />
                <div className="">
                  <h3 className="text-xl font-semibold text-[#1A1A1A]">
                    {brand.name}
                  </h3>

                  <p className="text-sm leading-6 text-[#666666]">
                    {brand.description}
                  </p>

                  <Link
                    to={`/brands?brand=${brand.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#EC0000]"
                  >
                    View Brand
                   <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedBrands;
