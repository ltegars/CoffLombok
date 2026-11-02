import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

// Asumsikan import path gambar dan logo sudah benar sesuai struktur foldermu
import kopling from "../../../assets/images/kopling/brand-kopling.webp";
import logoKopling from "../../../assets/icons/logo-kopling.svg";
import logoKupiKita from "../../../assets/icons/logo-kupi-kita.svg";
import logoEcm from "../../../assets/icons/logo-ecm.svg";
import logoKoling from "../../../assets/icons/logo-koling.svg";
import logoNgopiYuk from "../../../assets/icons/logo-ngopi-yuk.svg";
import logoKelanaKopi from "../../../assets/icons/logo-kopling.svg"; // Pastikan ini tidak duplikat dengan kopling jika memang beda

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

// Config Animasi Staggered
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15, // Jeda antar card saat muncul
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function FeaturedBrands() {
  return (
    <section id="brands" className="bg-[#F6F3EF] py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading Section - Animasi Muncul Pertama */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="mb-12 flex flex-col items-center text-center"
        >
          <motion.span
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-[1.5px] text-[#EC0000]"
          >
            Featured Brands
          </motion.span>

          <motion.h2
            variants={itemVariants}
            className="mt-3 text-3xl font-bold text-[#1A1A1A] sm:text-4xl"
          >
            Discover Lombok's Coffee Bikes
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-[#666666] sm:text-base sm:leading-7"
          >
            Meet the local coffee brands bringing great coffee around Lombok,
            one ride at a time.
          </motion.p>
        </motion.div>

        {/* Brand Cards Grid - Animasi Staggered */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {brands.map((brand) => (
            <motion.article
              variants={itemVariants}
              key={brand.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition-shadow duration-300 hover:shadow-xl hover:shadow-black/5"
            >
              {/* Image Container dengan efek Zoom saat di-hover */}
              <div className="relative overflow-hidden bg-gray-100">
                <img
                  src={brand.image}
                  alt={`Cover for ${brand.name}`}
                  loading="lazy"
                  width="300"
                  height="300"
                  className="h-56 w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="flex flex-1 gap-4 p-6">
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  loading="lazy"
                  width="300"
                  height="300"
                  className="h-10 w-10 shrink-0 rounded-full object-cover shadow-sm ring-1 ring-black/5"
                />

                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#1A1A1A] sm:text-xl">
                      {brand.name}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#666666]">
                      {brand.description}
                    </p>
                  </div>

                  {/* Tombol yang interaktif (panah geser) */}
                  <Link
                    to={`/brands?brand=${brand.slug}`}
                    className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#EC0000] transition-colors hover:text-[#c90000]"
                  >
                    View Brand
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default FeaturedBrands;
