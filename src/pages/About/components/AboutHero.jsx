import aboutMain from "../../../assets/images/about-main.webp";
import aboutSecond from "../../../assets/images/about-second.webp";
import coffeeBean from "../../../assets/images/coffee-bean.svg";

function AboutHero() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-36 bg-[#FBFAF9]">

      {/* Decorative Coffee Bean */}
      <img
        src={coffeeBean}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-5 w-70"
      />

      <img
        src={coffeeBean}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -bottom-10 w-40 scale-x-[-1]"
      />

      <div className="mx-auto grid max-w-300 items-center gap-16 lg:grid-cols-2">

        {/* Text */}
        <div>
          <span className="text-sm font-semibold text-[#EC0000]">
            ABOUT COFFEE HUB
          </span>

          <h1 className="mt-5 max-w-140 text-4xl font-bold leading-[1.05] tracking-tight text-[#111111] md:text-6xl">
            Connecting Lombok,
            <br />
            One Cup at a Time.
          </h1>

          <p className="mt-6 max-w-125 text-lg leading-7 text-[#777777]">
            Discover local coffee bikes, explore their menus,
            and find your next coffee stop around Lombok.
          </p>
        </div>

        {/* Images */}
        <div className="relative h-90">

          <img
            src={aboutMain}
            alt="Coffee bike in Lombok"
            className="absolute right-0 top-0 h-70 w-[82%] rounded-2xl object-cover"
          />

          <img
            src={aboutSecond}
            alt="Coffee bike activity"
            className="absolute bottom-0 left-0 z-10 h-41.25 w-[48%] rounded-2xl border-4 border-white object-cover shadow-lg"
          />

        </div>

      </div>
    </section>
  );
}

export default AboutHero;