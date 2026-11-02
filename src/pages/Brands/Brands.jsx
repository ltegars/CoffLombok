import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { brands } from "../../data/brands";

import BrandSelector from "./components/BrandSelector";
import BrandInfo from "./components/BrandInfo";
import MenuGrid from "./components/MenuGrid";

// Config Animasi Header
const headerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function Brands() {
  const [searchParams, setSearchParams] = useSearchParams();

  const brandSlug = searchParams.get("brand");
  const selectedSlug = brandSlug || brands[0].slug;

  const selectedBrand =
    brands.find((brand) => brand.slug === selectedSlug) || brands[0];

  const handleBrandChange = (slug) => {
    // Menyesuaikan target scroll: HP/Tablet = 200, Desktop (>=1024px) = 340
    const isDesktop = window.innerWidth >= 1024;
    const targetTop = isDesktop ? 250 : 200;

    window.scrollTo({ top: targetTop, behavior: "smooth" });
    setSearchParams({ brand: slug });
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Header Section */}
      <motion.section
        initial="hidden"
        animate="visible"
        variants={headerVariants}
        className="px-4 pb-10 pt-28 text-center sm:px-6 sm:pb-12 sm:pt-36 lg:px-8 lg:pt-40"
      >
        <motion.span
          variants={itemVariants}
          className="text-xs font-semibold uppercase tracking-[1.5px] text-[#EC0000]"
        >
          Our Brands
        </motion.span>

        <motion.h1
          variants={itemVariants}
          className="mt-4 text-3xl font-bold tracking-tight text-[#111111] sm:text-4xl md:text-5xl"
        >
          Coffee on the Move
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#777777] sm:text-base"
        >
          Discover local coffee bikes and explore their menus around Lombok.
        </motion.p>
      </motion.section>

      {/* Brand Selector */}
      <BrandSelector
        selectedBrand={selectedSlug}
        setSelectedBrand={handleBrandChange}
      />

      {/* Info & Menu Container with Crossfade Transition */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSlug} // Kunci transisi: Animasi ter-trigger saat slug berubah
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="flex flex-col gap-10 pb-20 pt-8"
          >
            {/* Info */}
            <BrandInfo brand={selectedBrand} />

            {/* Menu */}
            <MenuGrid menu={selectedBrand.menu} />
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}

export default Brands;