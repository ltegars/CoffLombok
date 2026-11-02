import { Bike, Coffee, MapPin, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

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
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function WhyCoffeeHub() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Heading Section */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="mb-12 text-center"
        >
          <motion.h2 
            variants={itemVariants}
            className="text-3xl font-bold tracking-tight text-[#1A1A1A] sm:text-4xl"
          >
            WHY CoffLombok
          </motion.h2>

          <motion.p 
            variants={itemVariants}
            className="mt-3 text-sm text-[#777777] sm:text-base"
          >
            Discover the coffee culture moving around Lombok.
          </motion.p>
        </motion.div>

        {/* Cards Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2"
        >
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <motion.div
                variants={itemVariants}
                key={reason.number}
                className="group relative flex gap-4 overflow-hidden rounded-xl border border-black/10 bg-[#FAFAFA] p-5 transition-all duration-300 hover:border-black/20 hover:shadow-md sm:gap-5 sm:p-6"
              >
                {/* Icon */}
                <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white shadow-sm transition-transform duration-300 group-hover:scale-110">
                  <Icon
                    size={18}
                    strokeWidth={1.8}
                    className="text-[#1A1A1A]"
                  />
                </div>

                {/* Content */}
                <div className="relative z-10 flex-1">
                  <h3 className="text-base font-semibold text-[#1A1A1A] sm:text-lg">
                    {reason.title}
                  </h3>
                  {/* Dihapus class w-76 agar deskripsi full width & responsif */}
                  <p className="mt-1.5 text-sm leading-relaxed text-[#777777]">
                    {reason.description}
                  </p>
                </div>

                {/* Number Watermark (Background) */}
                {/* Posisi disesuaikan agar tidak terpotong di layar HP */}
                <span className="absolute bottom-1 right-2 z-0 text-6xl font-bold leading-none text-black/5 transition-colors duration-300 group-hover:text-black/10 sm:-bottom-2 sm:-right-2 sm:text-[80px]">
                  {reason.number}
                </span>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

export default WhyCoffeeHub;