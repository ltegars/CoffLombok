import { FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";
import { MapPin, Clock3 } from "lucide-react";

function BrandInfo({ brand }) {
  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-4xl">
        {/* Card Container */}
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-black/5 bg-[#FAF9F7] p-6 shadow-sm md:flex-row md:items-start md:gap-8 md:p-8">
          {/* Logo Section */}
          <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-white p-4 shadow-sm md:h-36 md:w-36">
            <img
              src={brand.logo}
              alt={`${brand.name} Logo`}
              loading="lazy"
              width="300"
              height="300"
              className="h-full w-full object-contain"
            />
          </div>

          {/* Divider (Hidden on Mobile, Vertical on Desktop) */}
          <div className="hidden h-40 w-px shrink-0 bg-black/10 md:block" />

          {/* Information Section */}
          <div className="flex w-full flex-1 flex-col items-center text-center md:items-start md:text-left">
            <h2 className="text-2xl font-bold tracking-tight text-[#222222] md:text-3xl">
              {brand.name}
            </h2>
            <p className="mt-1.5 text-base font-medium text-[#444444] md:text-lg">
              {brand.slogan}
            </p>
            <p className="mt-1 text-sm text-[#777777]">{brand.office}</p>

            {/* Operasional: Location & Hours */}
            <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:gap-6 md:items-start">
              {/* Location */}
              <div className="flex items-center gap-3 md:items-start">
                <MapPin
                  size={22}
                  strokeWidth={2}
                  className="mt-0.5 text-[#3A2A20]"
                />
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#777777]">
                    Location
                  </span>
                  <p className="mt-0.5 max-w-50 text-sm font-medium leading-snug text-[#222222]">
                    {brand.location}
                  </p>
                </div>
              </div>

              {/* Divider (Horizontal on Mobile-SM, Vertical on SM+) */}
              <div className="h-px w-16 bg-black/10 sm:h-10 sm:w-px md:h-12" />

              {/* Hours */}
              <div className="flex items-center gap-3 md:items-start">
                <Clock3
                  size={22}
                  strokeWidth={2}
                  className="mt-0.5 text-[#3A2A20]"
                />
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#777777]">
                    Hours
                  </span>
                  <p className="mt-0.5 text-sm font-medium leading-snug text-[#222222]">
                    {brand.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="mt-8 flex items-center justify-center gap-3 md:justify-start">
              {brand.social?.instagram && (
                <a
                  href={brand.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#555] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white hover:shadow-md"
                >
                  <FaInstagram size={18} />
                </a>
              )}

              {brand.social?.whatsapp && (
                <a
                  href={brand.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#555] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white hover:shadow-md"
                >
                  <FaWhatsapp size={18} />
                </a>
              )}

              {brand.social?.tiktok && (
                <a
                  href={brand.social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#555] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:bg-black hover:text-white hover:shadow-md"
                >
                  <FaTiktok size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandInfo;
