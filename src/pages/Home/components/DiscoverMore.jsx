import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function DiscoverMore() {
  return (
    <section className="bg-[#3A2A20] py-24">
      <div className="mx-auto flex w-full max-w-300 flex-col items-center px-6 text-center">
        {/* Label */}
        <span className="text-xs font-semibold uppercase tracking-[1.5px] text-[#EC0000]">
          Discover More
        </span>

        {/* Heading */}
        <h2 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
          Find Your Next Favorite Coffee
        </h2>

        {/* Description */}
        <p className="mt-4 text-sm text-white/60">
          Explore local coffee bikes across Lombok.
        </p>

        {/* Button */}
        <Link
          to="/brands"
          className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#EC0000] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#C90000]"
        >
          Explore All Brands
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}

export default DiscoverMore;
