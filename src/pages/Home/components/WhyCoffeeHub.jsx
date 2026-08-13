import {
  Bike,
  Coffee,
  MapPin,
  ExternalLink,
} from "lucide-react"

const reasons = [
  {
    number: "01",
    icon: Bike,
    title: "Discover Local Brands",
    description:
      "Find local coffee bike brands from across Lombok and get to know the people behind every ride.",
  },
  {
    number: "02",
    icon: Coffee,
    title: "Explore Their Coffee",
    description:
      "Discover each brands signature menu and unique character.",
  },
  {
    number: "03",
    icon: MapPin,
    title: "Know Where They Operate",
    description:
      "Explore operating areas and find coffee bikes currently near you.",
  },
  {
    number: "04",
    icon: ExternalLink,
    title: "Connect Directly",
    description:
      "Find their Instagram, WhatsApp, and other social media channels to get in touch directly.",
  },
]

function WhyCoffeeHub() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto w-full max-w-300 px-6">

        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold tracking-tight text-[#1A1A1A]">
            WHY CoffLombok
          </h2>

          <p className="mt-3 text-sm text-[#777777]">
            Discover the coffee culture moving around Lombok.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {reasons.map((reason) => {
            const Icon = reason.icon

            return (
              <div
                key={reason.number}
                className="relative flex gap-5 min-h-37.5 overflow-hidden rounded-xl border border-black/10 bg-[#FAFAFA] p-6"
              >
                {/* Icon */}
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-black/10 bg-white">
                  <Icon
                    size={18}
                    strokeWidth={1.8}
                    className="text-[#1A1A1A]"
                  />
                </div>

                {/* Content */}
                <div className="max-w-[75%]">
                  <h3 className="text-lg font-semibold text-[#1A1A1A]">
                    {reason.title}
                  </h3>

                  <p className="mt-1 text-sm w-76  leading-5 text-[#777777]">
                    {reason.description}
                  </p>
                </div>

                {/* Number */}
                <span className="absolute bottom-3 right-5 text-[64px] font-bold leading-none text-black/4">
                  {reason.number}
                </span>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default WhyCoffeeHub