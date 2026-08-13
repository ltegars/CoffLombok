import { brands } from "../../../data/brands";

function BrandSelector({
  selectedBrand,
  setSelectedBrand,
}) {
  return (
    <section className="px-6">
      <div className="mx-auto flex max-w-300 flex-wrap justify-center gap-2">

        {brands.map((brand) => {
          const isActive = selectedBrand === brand.slug;

          return (
            <button
              key={brand.slug}
              onClick={() => setSelectedBrand(brand.slug)}
              className={`
                flex
                items-center
                gap-2
                rounded-xl border px-5 py-3
                text-sm font-medium
                transition
                ${
                  isActive
                    ? "border-[#3A2A20] bg-[#3A2A20] text-white"
                    : "border-black/10 bg-white text-[#222222] hover:border-[#3A2A20]"
                }
              `}
            >
              <img src={brand.logo} alt="" className="w-8"/>
              {brand.name}
            </button>
          );
        })}

      </div>
    </section>
  );
}

export default BrandSelector;