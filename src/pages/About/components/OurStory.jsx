import { motion } from "framer-motion";
import aboutMain from "../../../assets/images/about-main.webp";
import aboutSecond from "../../../assets/images/about-second.webp";

// Config Animasi Teks
const textVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function OurStory() {
  return (
    <section className="overflow-hidden px-6 py-20 md:py-24">
      <div className="mx-auto grid max-w-300 items-center gap-16 lg:grid-cols-2 lg:gap-20">
        
        {/* Images Container */}
        <div className="relative h-85 w-full">
          {/* Main Image (Kiri Atas) */}
          <motion.img
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            src={aboutMain}
            alt="Coffee bike community"
            className="absolute left-0 top-0 h-67.5 w-[75%] rounded-2xl object-cover shadow-sm"
          />

          {/* Secondary Image (Kanan Bawah) */}
          <motion.img
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            src={aboutSecond}
            alt="Coffee bike activity"
            className="absolute bottom-0 right-0 z-10 h-41.25 w-[48%] rounded-2xl border-4 border-white object-cover shadow-lg"
          />
        </div>

        {/* Text Content */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.span
            variants={textVariants}
            className="block text-sm font-semibold text-[#EC0000]"
          >
            OUR STORY
          </motion.span>

          <motion.h2
            variants={textVariants}
            className="mt-4 max-w-125 text-3xl font-bold leading-tight text-[#222222] sm:text-4xl md:text-5xl"
          >
            Coffee culture doesn't
            <br className="hidden md:block" />
            {" "}always happen inside a coffee shop.
          </motion.h2>

          <motion.p
            variants={textVariants}
            className="mt-6 max-w-115 text-base leading-7 text-[#666666]"
          >
            Around Lombok, local coffee bikes bring good coffee closer to
            people.
          </motion.p>

          <motion.p
            variants={textVariants}
            className="mt-4 max-w-115 text-base leading-7 text-[#666666]"
          >
            We created CoffLombok to connect these amazing coffee bike
            brands with you. Explore, support, and enjoy local.
          </motion.p>
        </motion.div>

      </div>
    </section>
  );
}

export default OurStory;