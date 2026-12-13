import { motion } from "framer-motion";
import coffeeBean from "../../../assets/images/coffee-bean2.webp";

// Config Animasi Teks
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-[#FBFAF9] px-6 pb-14 pt-36">

      {/* Decorative coffee bean (Kiri Bawah) - z-0 di belakang */}
      <motion.img
        initial={{ opacity: 0, rotate: -20 }}
        animate={{ opacity: 1, rotate: -10, y: [0, 8, 0] }}
        transition={{
          y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
          opacity: { duration: 1 },
        }}
        src={coffeeBean}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 z-0 w-22 md:w-30 lg:w-36 scale-x-[-1]"
      />

      {/* Decorative coffee bean (Kanan Atas) - z-0 di belakang */}
      <motion.img
        initial={{ opacity: 0, rotate: 0 }}
        animate={{ opacity: 1, rotate: -10, y: [0, -8, 0] }}
        transition={{
          y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          opacity: { duration: 1 },
        }}
        src={coffeeBean}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-18 z-0 w-32 md:w-40 md:top-15 lg:w-40"
      />

      {/* Content Wrapper - relative z-10 di depan */}
      <motion.div
        initial="hidden"
        animate="visible"
        transition={{ staggerChildren: 0.15 }}
        className="relative z-10 mx-auto max-w-300 text-center"
      >
        <motion.span
          variants={fadeInUp}
          className="block text-sm font-semibold text-[#EC0000]"
        >
          GET IN TOUCH
        </motion.span>

        <motion.h1
          variants={fadeInUp}
          className="mt-5 text-4xl font-bold tracking-tight text-[#111111] md:text-6xl"
        >
          We'd love to hear from you.
        </motion.h1>

        <motion.p
          variants={fadeInUp}
          className="mx-auto mt-6 max-w-130 text-base leading-7 text-[#777777] md:text-lg"
        >
          Have a question, suggestion, or want your coffee brand
          featured on Coffee Hub?
        </motion.p>
      </motion.div>
    </section>
  );
}

export default ContactHero;