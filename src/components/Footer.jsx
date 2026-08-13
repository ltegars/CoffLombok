import { Link } from "react-router-dom";
import logo from "../assets/icons/iconWeb-scroll.svg";

function Footer() {
  return (
    <footer className="bg-[#391C14] text-white">
      {/* Main Footer */}
      <div className="mx-auto flex w-full max-w-300 justify-between px-8 py-16">
        {/* Brand */}
        <div className="max-w-70">
          <img src={logo} alt="CoffLombok" className="h-auto w-14.5" />

          <p className="mt-4 text-sm leading-6 text-white/60">
            Discover local coffee bikes
            <br />
            across Lombok.
          </p>
        </div>

        {/* Links */}
        <div className="flex gap-20">
          {/* Explore */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">
              Explore
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/brands"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  Brands
                </Link>
              </li>

              <li>
                <Link
                  to="/about-us"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-white">
              Connect
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="https://www.instagram.com/tgr__18/"
                  target="_blank"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  Instagram
                </a>
              </li>

              <li>
                <a
                  href="https://www.tiktok.com/@tegar866?is_from_webapp=1&sender_device=pc"
                  target="_blank"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  Tiktok
                </a>
              </li>

              <li>
                <a
                  href="#"
                  target="_blank"
                  className="text-sm text-white/60 transition hover:text-white"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex w-full max-w-300 items-center justify-center gap-10 px-6 py-4 text-xs text-white/40">
          <span>© 2026 CoffeLombok</span>

          <span>Made in Lombok</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
