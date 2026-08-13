import { useSearchParams } from "react-router-dom";

import { brands } from "../../data/brands";

import BrandSelector from "./components/BrandSelector";
import BrandInfo from "./components/BrandInfo";
import MenuGrid from "./components/MenuGrid";

function Brands() {
  const [searchParams, setSearchParams] = useSearchParams();

  const brandSlug = searchParams.get("brand");

  const selectedSlug = brandSlug || brands[0].slug;

  const selectedBrand =
    brands.find((brand) => brand.slug === selectedSlug) || brands[0];

  const handleBrandChange = (slug) => {
    setSearchParams({ brand: slug });
  };

  return (
    <main className="bg-white">
      {/* Header */}
      <section className="px-6 pb-14 pt-32 text-center">
        <span className="text-xs font-semibold uppercase tracking-[1.5px] text-[#EC0000]">
          OUR BRANDS
        </span>

        <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#111111]">
          Coffee on the Move
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-base text-[#777777]">
          Discover local coffee bikes and explore their menus around Lombok.
        </p>
      </section>

      {/* Selector */}
      <BrandSelector
        selectedBrand={selectedSlug}
        setSelectedBrand={handleBrandChange}
      />

      {/* Info */}
      <BrandInfo brand={selectedBrand} />

      {/* Menu */}
      <MenuGrid menu={selectedBrand.menu} />
    </main>
  );
}

export default Brands;
