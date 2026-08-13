import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";

import defaultLogo from "../assets/icons/iconWeb-default.svg";
import scrollLogo from "../assets/icons/iconWeb-scroll.svg";

function Navbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isTransparent = isHome && !scrolled;

  return (
    <nav
      className={`
        fixed top-0 left-0 z-1000
        flex h-19 w-full items-center justify-center
        transition-all duration-300

        ${
          isTransparent
            ? "bg-transparent"
            : "border-b border-black/8  backdrop-blur-[14px]"
        }
      `}
    >
      <div className="flex w-full max-w-300 items-center justify-between px-8">
        {/* Logo + Brand */}
        <NavLink
          to="/"
          className={`
            flex items-center gap-2
            text-lg font-bold
            transition-colors duration-300

            ${isTransparent ? "text-white" : "text-[#1a1a1a]"}
          `}
        >
          <img
            src={isTransparent ? scrollLogo : defaultLogo}
            alt="CoffLombok"
            className="w-9.5 object-contain"
          />

          <span>CoffLombok</span>
        </NavLink>

        {/* Navigation */}
        <div className="flex items-center gap-6">
          {/* Home */}
          <NavLink
            to="/"
            className={({ isActive }) => `
              text-base font-medium transition-colors

              ${
                isActive
                  ? "text-[#EC0000]"
                  : isTransparent
                    ? "text-white"
                    : "text-[#1a1a1a]"
              }
            `}
          >
            Home
          </NavLink>

          {/* Brands */}
          <NavLink
            to="/brands"
            className={({ isActive }) => `
              text-base font-medium transition-colors

              ${
                isActive
                  ? "text-[#EC0000]"
                  : isTransparent
                    ? "text-white"
                    : "text-[#1a1a1a]"
              }
            `}
          >
            Brands
          </NavLink>

          {/* About */}
          <NavLink
            to="/about-us"
            className={({ isActive }) => `
              text-base font-medium transition-colors

              ${
                isActive
                  ? "text-[#EC0000]"
                  : isTransparent
                    ? "text-white"
                    : "text-[#1a1a1a]"
              }
            `}
          >
            About Us
          </NavLink>

          {/* Contact */}
          <NavLink
            to="/contact"
            className={({ isActive }) => `
              text-base font-medium transition-colors

              ${
                isActive
                  ? "text-[#EC0000]"
                  : isTransparent
                    ? "text-white"
                    : "text-[#1a1a1a]"
              }
            `}
          >
            Contact
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
