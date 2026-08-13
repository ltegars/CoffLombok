import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <video
        className="absolute inset-0 z-0 h-full w-full scale-x-[-1] object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/hero2.mp4" type="video/mp4" />
      </video>  

      <div className="relative z-1 flex min-h-screen w-full items-center bg-black/45 justify-center">
        <div className=" flex w-full max-w-300 items-center pt-25 pb-15">
          <div className="flex max-w-175 flex-col items-start">
            <span className="inline-flex items-center rounded-full border border-white/25 bg-white/12 px-3.5 py-2 text-[13px] font-semibold tracking-[1.2px] text-white backdrop-blur-[10px]">
              LOCAL COFFEE • ELECTRIC BIKES • LOMBOK
            </span>

            <h1 className="mt-6 text-[58px] font-bold leading-[1.08] tracking-[-1.5px] text-white">
              Discover Lombok's <br />
              Mobile Coffee Experience
            </h1>

            <p className="mt-6 max-w-147.5 text-[17px] leading-[1.7] text-white/85">
              Explore local coffee bike brands, discover their signature drinks,
              and connect with them directly.
            </p>

            <div className="mt-8 flex items-center gap-3.5">
              <Link
                to="/brands"
                className="inline-flex h-12 min-w-36.25 items-center justify-center rounded-full bg-[#ec0000] px-5.5 text-sm font-semibold text-white transition-all duration-250 ease-in-out hover:-translate-y-0.5 hover:bg-[#c90000]"
              >
                Explore Brands
              </Link>

              <Link
                to="/about-us"
                className="inline-flex h-12 min-w-36.25 items-center justify-center rounded-full border border-white/70 bg-white/8 px-5.5 text-sm font-semibold text-white backdrop-blur-[6px] transition-all duration-250 ease-in-out hover:-translate-y-0.5 hover:bg-white hover:text-[#1a1a1a]"
              >
                Learn More
              </Link>
            </div>

            <div className="mt-12.5 flex items-center gap-13.75">
              <div className="flex items-center gap-2">
                <strong className="text-[28px] font-bold leading-none text-white">
                  6+
                </strong>
                <span className="text-[13px] text-white/75">Brands</span>
              </div>

              <div className="flex items-center gap-2">
                <strong className="text-[28px] font-bold leading-none text-white">
                  60+
                </strong>
                <span className="text-[13px] text-white/75">Drinks</span>
              </div>

              <div className="flex items-center gap-2">
                <strong className="text-[28px] font-bold leading-none text-white">
                  90%
                </strong>
                <span className="text-[13px] text-white/75">
                  Electric Bikes
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
