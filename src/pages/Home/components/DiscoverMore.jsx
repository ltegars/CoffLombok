import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// Config Animasi Staggered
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
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function DiscoverMore() {
  return (
    <section className="relative overflow-hidden bg-[#3A2A20] py-16 sm:py-20 md:py-24">
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
        
        {/* Container Animasi */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="flex flex-col items-center"
        >
          {/* Label */}
          <motion.span
            variants={itemVariants}
            className="text-xs font-semibold uppercase tracking-[1.5px] text-[#EC0000]"
          >
            Discover More
          </motion.span>

          {/* Heading */}
          <motion.h2
            variants={itemVariants}
            className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
          >
            Find Your Next Favorite Coffee
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base"
          >
            Explore local coffee bikes across Lombok.
          </motion.p>

          {/* Button */}
          <motion.div variants={itemVariants} className="mt-8">
            <Link
              to="/brands"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#EC0000] px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C90000] hover:shadow-red-950/40"
            >
              Explore All Brands
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

export default DiscoverMore;