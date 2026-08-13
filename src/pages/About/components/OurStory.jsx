import aboutMain from "../../../assets/images/about-main.webp";
import aboutSecond from "../../../assets/images/about-second.webp";

function OurStory() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto grid max-w-300 items-center gap-20 lg:grid-cols-2">
        {/* Images */}
        <div className="relative h-85">
          <img
            src={aboutMain}
            alt="Coffee bike community"
            className="absolute left-0 top-0 h-67.5 w-[75%] rounded-2xl object-cover"
          />

          <img
            src={aboutSecond}
            alt="Coffee bike activity"
            className="absolute bottom-0 right-0 z-10 h-41.25 w-[48%] rounded-2xl border-4 border-white object-cover shadow-lg"
          />
        </div>

        {/* Text */}
        <div>
          <span className="text-sm font-semibold text-[#EC0000]">
            OUR STORY
          </span>

          <h2 className="mt-5 max-w-125 text-4xl font-bold leading-tight text-[#222222] md:text-5xl">
            Coffee culture doesn't
            <br className="hidden md:block" />
            always happen inside a coffee shop.
          </h2>

          <p className="mt-6 max-w-115 text-base leading-7 text-[#666666]">
            Around Lombok, local coffee bikes bring good coffee closer to
            people.
          </p>

          <p className="mt-5 max-w-115 text-base leading-7 text-[#666666]">
            We created CoffLombok to connect these amazing coffee bike
            brands with you. Explore, support, and enjoy local.
          </p>
        </div>
      </div>
    </section>
  );
}

export default OurStory;
