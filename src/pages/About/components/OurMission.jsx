import { HandHeart, MapPin, Users } from "lucide-react";


const missions = [
  {
    icon: HandHeart,
    title: "Support Local",
    description: "We support local coffee bike brands and help them grow.",
  },
  {
    icon: MapPin,
    title: "Explore & Discover",
    description: "Find unique coffee spots and signature drinks.",
  },
  {
    icon: Users,
    title: "Connect Community",
    description: "Build a community that loves local coffee and good vibes.",
  },
];

function OurMission() {
  return (
    <section className="px-6 pb-24 pt-8">
      <div className="mx-auto max-w-300 text-center">
        {/* Heading */}
        <span className="text-sm font-semibold text-[#EC0000]">
          OUR MISSION
        </span>

        <h2 className="mx-auto mt-5 max-w-160 text-4xl font-bold leading-tight text-[#222222] md:text-5xl">
          Bringing Lombok's coffee
          <br />
          culture closer to you.
        </h2>

        <p className="mx-auto mt-5 max-w-145 text-base leading-7 text-[#666666]">
          We're here to connect people with local coffee bikes, support local
          brands, and grow the coffee culture in Lombok.
        </p>

        {/* Cards */}
        <div className="mx-auto mt-12 grid max-w-200 gap-5 md:grid-cols-3">
          {missions.map((mission) => {
            const Icon = mission.icon;

            return (
              <div
                key={mission.title}
                className="rounded-2xl border border-black/10 bg-[#FAF9F7] px-6 py-7"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FDE1E1]">
                  <Icon size={25} strokeWidth={2} className="text-[#EC0000]" />
                </div>

                <h3 className="mt-5 font-semibold text-[#222222]">
                  {mission.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#777777]">
                  {mission.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OurMission;
