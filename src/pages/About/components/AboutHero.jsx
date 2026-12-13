import { motion } from "framer-motion";
import aboutMain from "../../../assets/images/about-main.webp";
import aboutSecond from "../../../assets/images/about-second.webp";
import coffeeBean from "../../../assets/images/coffee-bean.webp";

// Config Animasi Teks
const fadeInUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#FBFAF9] px-6 pb-24 pt-36">

      {/* Decorative Coffee Bean (Atas Kanan) - z-0 (di belakang) */}
      <motion.img
        initial={{ opacity: 0, rotate: -10 }}
        animate={{ opacity: 1, rotate: 0, y: [0, -12, 0] }}
        transition={{
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 1 },
        }}
        src={coffeeBean}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-10 z-0 w-45 md:w-50 md:top-15 lg:w-70"
      />

      {/* Decorative Coffee Bean (Bawah Kiri) - z-0 (di belakang) */}
      <motion.img
        initial={{ opacity: 0, rotate: 10 }}
        animate={{ opacity: 1, rotate: 0, y: [0, 12, 0] }}
        transition={{
          y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          opacity: { duration: 1 },
        }}
        src={coffeeBean}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-16 z-0 w-40 scale-x-[-1]"
      />

      {/* Grid Container - relative z-10 (di depan biji kopi) */}
      <div className="relative z-10 mx-auto grid max-w-300 items-center gap-16 lg:grid-cols-2">

        {/* Text Container */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.span
            variants={fadeInUp}
            className="block text-sm font-semibold text-[#EC0000]"
          >
            ABOUT COFFEE HUB
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            className="mt-5 max-w-140 text-4xl font-bold leading-[1.05] tracking-tight text-[#111111] md:text-6xl"
          >
            Connecting Lombok,
            <br />
            One Cup at a Time.
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="mt-6 max-w-125 text-lg leading-7 text-[#777777]"
          >
            Discover local coffee bikes, explore their menus,
            and find your next coffee stop around Lombok.
          </motion.p>
        </motion.div>

        {/* Images Stack */}
        <div className="relative h-90">

          {/* Gambar Utama (Belakang) */}
          <motion.img
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            src={aboutMain}
            alt="Coffee bike in Lombok"
            className="absolute right-0 top-0 h-70 w-[82%] rounded-2xl object-cover shadow-sm"
          />

          {/* Gambar Sekunder (Tumpuk Depan Kiri) */}
          <motion.img
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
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