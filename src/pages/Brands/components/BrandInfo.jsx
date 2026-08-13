import { FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";
import { MapPin, Clock3 } from "lucide-react";

function BrandInfo({ brand }) {
  return (
    <section className="px-6 pb-12 pt-10">
      <div className="mx-auto max-w-225">
        <div className="flex items-center gap-8 rounded-2xl border border-black/10 bg-[#FAF9F7] p-8">
          {/* Logo */}
          <div className="flex h-32 w-32 shrink-0 items-center justify-center">
            <img
              src={brand.logo}
              alt={brand.name}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="h-46 w-px bg-black/10" />

          {/* Information */}
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-[#222222]">{brand.name}</h2>

            <p className="mt-1 text-lg text-[#333333]">{brand.slogan}</p>
            <p className="mt-1 text-lg text-[#777777]">{brand.office}</p>

            <div className="mt-5 flex items-center gap-6">
              {/* Location */}
              <div className="flex items-center gap-2">
                <MapPin size={24} strokeWidth={2} className="text-[#3A2A20]" />

                <div>
                  <span className="text-xs text-[#777777]">Location Mangkal</span>

                  <p className="text-sm font-medium text-[#222222]">
                    {brand.location}
                  </p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-10 w-px bg-black/10" />

              {/* Hours */}
              <div className="flex items-center gap-2">
                <Clock3 size={24} strokeWidth={2} className="text-[#3A2A20]" />

                <div>
                  <span className="text-xs text-[#777777]">Hours</span>

                  <p className="text-sm font-medium text-[#222222]">
                    {brand.hours}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3">
              {/* Instagram */}
              <a
                href={brand.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#555] transition hover:border-[#EC0000] hover:text-[#EC0000]"
              >
                <FaInstagram size={17} />
              </a>

              {/* WhatsApp */}
              <a
                href={brand.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#555] transition hover:border-[#EC0000] hover:text-[#EC0000]"
              >
                <FaWhatsapp size={17} />
              </a>

              {/* TikTok */}
              <a
                href={brand.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#555] transition hover:border-[#EC0000] hover:text-[#EC0000]"
              >
                <FaTiktok size={17} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandInfo;
