import { motion } from "framer-motion";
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

// Config Animasi
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function OurMission() {
  return (
    <section className="overflow-hidden px-6 pb-24 pt-8">
      <div className="mx-auto max-w-5xl text-center">
        
        {/* Header Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.span
            variants={itemVariants}
            className="block text-sm font-semibold text-[#EC0000]"
          >
            OUR MISSION
          </motion.span>

          <motion.h2
            variants={itemVariants}
            className="mx-auto mt-4 max-w-2xl text-3xl font-bold leading-tight text-[#222222] sm:text-4xl md:text-5xl"
          >
            Bringing Lombok's coffee
            <br className="hidden sm:block" /> culture closer to you.
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#666666]"
          >
            We're here to connect people with local coffee bikes, support local
            brands, and grow the coffee culture in Lombok.
          </motion.p>
        </motion.div>

        {/* Mission Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {missions.map((mission) => {
            const Icon = mission.icon;

            return (
              <motion.div
                key={mission.title}
                variants={itemVariants}
                className="group flex flex-col items-center rounded-2xl border border-black/5 bg-[#FAF9F7] px-6 py-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#EC0000]/20 hover:bg-white hover:shadow-xl"
              >
                {/* Icon Container with Scale Effect */}
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FDE1E1] transition-transform duration-300 group-hover:scale-110">
                  <Icon size={26} strokeWidth={2} className="text-[#EC0000]" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#222222]">
                  {mission.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#777777]">
                  {mission.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default OurMission;