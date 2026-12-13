import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import logo from "../assets/icons/iconWeb-scroll.webp";

// Config Animasi Framer Motion
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function Footer() {
  return (
    <footer className="bg-[#391C14] text-white">
      {/* Main Footer Container */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={containerVariants}
        className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-12 md:flex-row md:justify-between md:gap-12 md:py-16 lg:px-8"
      >
        {/* Brand */}
        <motion.div variants={itemVariants} className="max-w-xs">
          <img
            src={logo}
            alt="CoffLombok"
            loading="lazy"
            width="300"
            height="300"
            className="h-10 w-auto md:h-15 lg:h-20"
          />

          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Discover local coffee bikes <br className="hidden sm:inline" />
            across Lombok.
          </p>
        </motion.div>

        {/* Links Grid */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 gap-8 sm:gap-16 md:gap-20"
        >
          {/* Explore */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Explore
            </h3>

            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  to="/"
                  className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/brands"
                  className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Brands
                </Link>
              </li>

              <li>
                <Link
                  to="/about-us"
                  className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Connect
            </h3>

            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href="https://www.instagram.com/tgr__18/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Instagram
                </a>
              </li>

              <li>
                <a
                  href="https://www.tiktok.com/@tegar866?is_from_webapp=1&sender_device=pc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Tiktok
                </a>
              </li>

              <li>
                <a
                  href="mailto:contact@cofflombok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/60 transition-colors duration-200 hover:text-white"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center gap-2 px-6 py-4 text-xs text-white/40 sm:flex-row lg:px-8">
          <span>© 2026 CoffLombok</span>

          <span>Made by Antek-antek Async</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
