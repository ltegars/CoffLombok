import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

import defaultLogo from "../assets/icons/iconWeb-default.svg";
import scrollLogo from "../assets/icons/iconWeb-scroll.svg";

// Data Link Navigasi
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

  // Efek transisi background saat di-scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Otomatis tutup menu mobile saat berpindah halaman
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

        {/* Desktop Navigation Links + Language Switcher */}
        <div className="hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-8">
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

          {/* Language Switcher Desktop */}
          <div
            className={`pl-2 border-l ${
              isTransparent ? "border-white/20" : "border-black/10"
            }`}
          >
            <LanguageSwitcher
              isTransparent={isTransparent}
              id="google_translate_desktop"
            />
          </div>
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

      {/* Mobile Menu Dropdown Overlay */}
      {/* Selalu di-render di DOM agar ID google_translate_mobile langsung siap dimuat */}
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className={`overflow-hidden border-b border-black/5 bg-white shadow-xl md:hidden ${
          isOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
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

          {/* Language Switcher Mobile */}
          <div className="mt-3 border-t border-black/10 pt-4 px-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-[#1a1a1a]/70">
              Language / Bahasa:
            </span>
            <LanguageSwitcher
              isTransparent={false}
              id="google_translate_mobile"
            />
          </div>
        </div>
      </motion.div>
    </header>
  );
}

export default Navbar;