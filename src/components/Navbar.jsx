import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

import defaultLogo from "../assets/icons/iconWeb-default.webp";
import scrollLogo from "../assets/icons/iconWeb-scroll.webp";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Brands", path: "/brands" },
  { name: "About Us", path: "/about-us" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const isTransparent = isHome && !scrolled && !isOpen;

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        isTransparent
          ? "bg-transparent py-5"
          : "bg-white/90 py-4 shadow-sm backdrop-blur-md border-b border-black/5"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo + Brand Name */}
        <NavLink
          to="/"
          className={`flex items-center gap-2.5 text-lg font-bold transition-colors duration-300 ${
            isTransparent ? "text-white" : "text-[#1a1a1a]"
          }`}
        >
          <img
            src={isTransparent ? scrollLogo : defaultLogo}
            alt="CoffLombok Logo"
            loading="lazy"
            width="300"
            height="300"
            className="h-8 w-auto object-contain sm:h-9"
          />
          <span className="tracking-tight">CoffLombok</span>
        </NavLink>

        {/* Right Area: Nav Links + Language Switcher + Hamburger */}
        <div className="flex items-center gap-3 sm:gap-4 md:gap-8">
          {/* Desktop Nav Links */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `
                  text-sm font-semibold transition-colors duration-200
                  ${
                    isActive
                      ? "text-[#EC0000]"
                      : isTransparent
                        ? "text-white/90 hover:text-white"
                        : "text-[#1a1a1a]/80 hover:text-[#EC0000]"
                  }
                `}
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Language Switcher (Langsung Muncul di Mobile & Desktop Top Bar) */}
          <div className={`md:pl-2 md:border-l ${isTransparent ? "md:border-white/20" : "md:border-black/10"}`}>
            <LanguageSwitcher isTransparent={isTransparent} />
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`flex h-10 w-10 items-center justify-center rounded-lg p-2 transition-colors md:hidden ${
              isTransparent
                ? "text-white hover:bg-white/10"
                : "text-[#1a1a1a] hover:bg-black/5"
            }`}
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown Overlay (Menu Navigasi Saja) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden border-b border-black/5 bg-white shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 pt-3 pb-6 sm:px-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) => `
                    rounded-lg px-4 py-3 text-base font-semibold transition-colors
                    ${
                      isActive
                        ? "bg-[#EC0000]/10 text-[#EC0000]"
                        : "text-[#1a1a1a] hover:bg-black/5"
                    }
                  `}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;