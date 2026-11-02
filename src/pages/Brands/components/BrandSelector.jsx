import { brands } from "../../../data/brands";

function BrandSelector({ selectedBrand, setSelectedBrand }) {
  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Container Scroll - Horizontal di HP, Wrap/Tengah di Desktop */}
        <div
          className="
            flex w-full items-center gap-3 overflow-x-auto pb-4 pt-2 
            md:flex-wrap md:justify-center md:overflow-x-visible md:pb-2
            /* Hiding scrollbar but keeping functionality */
            [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden
          "
        >
          {brands.map((brand) => {
            const isActive = selectedBrand === brand.slug;

            return (
              <button
                key={brand.slug}
                onClick={() => setSelectedBrand(brand.slug)}
                className={`
                  group flex shrink-0 items-center gap-2.5 rounded-full border px-5 py-2.5 
                  text-sm font-semibold transition-all duration-300 active:scale-95
                  ${
                    isActive
                      ? "border-[#3A2A20] bg-[#3A2A20] text-white shadow-md shadow-[#3A2A20]/20"
                      : "border-black/10 bg-white text-[#555555] hover:border-[#3A2A20]/50 hover:bg-black/5 hover:text-[#111111]"
                  }
                `}
              >
                {/* Logo Image */}
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  loading="lazy"
                  width="300"
                  height="300"
                  className="h-7 w-7 object-contain drop-shadow-sm transition-transform duration-300 group-hover:scale-110"
                />

                {/* Brand Name */}
                <span>{brand.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default BrandSelector;
