import { MapPin, Mail, Send } from "lucide-react";

import { FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";

function ContactPanel() {
  return (
    <section className="px-6 pb-20 pt-8">
      <div className="mx-auto max-w-300 rounded-2xl border border-black/10 bg-[#FAF9F7] p-8 md:p-10 lg:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          {/* ================= LEFT ================= */}
          <div className="relative pr-0 lg:border-r lg:border-black/10 lg:pr-12">
            <h2 className="text-2xl font-bold text-[#222222]">
              CONTACT INFORMATION
            </h2>

            {/* Location */}
            <div className="mt-8 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white">
                <MapPin
                  size={18}
                  strokeWidth={1.8}
                  className="text-[#3A2A20]"
                />
              </div>

              <div>
                <span className="text-xs font-medium uppercase text-[#777777]">
                  Location
                </span>

                <p className="mt-1 text-sm font-semibold text-[#222222]">
                  Mataram, Lombok
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="mt-6 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white">
                <Mail size={18} strokeWidth={1.8} className="text-[#3A2A20]" />
              </div>

              <div>
                <span className="text-xs font-medium uppercase text-[#777777]">
                  Email
                </span>

                <p className="mt-1 text-sm font-semibold text-[#222222]">
                  hello@coffeehublombok.com
                </p>
              </div>
            </div>

            {/* Follow Us */}
            <div className="mt-10 border-t border-black/10 pt-7">
              <h3 className="text-sm font-semibold text-[#222222]">
                FOLLOW US
              </h3>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/tgr__18/" target="_blank"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#3A2A20] transition hover:border-[#EC0000] hover:text-[#EC0000]"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href="#"
                  aria-label="WhatsApp" target="_blank"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#3A2A20] transition hover:border-[#EC0000] hover:text-[#EC0000]"
                >
                  <FaWhatsapp size={18} />
                </a>

                <a
                  href="https://www.tiktok.com/@tegar866?is_from_webapp=1&sender_device=pc" target="_blank"
                  aria-label="TikTok"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#3A2A20] transition hover:border-[#EC0000] hover:text-[#EC0000]"
                >
                  <FaTiktok size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* ================= RIGHT ================= */}
          <div>
            <h2 className="text-2xl font-bold text-[#222222]">
              SEND US A MESSAGE
            </h2>

            <form className="mt-8 space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-[#222222]"
                >
                  NAME
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm text-[#222222] outline-none transition placeholder:text-[#999999] focus:border-[#EC0000]"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[#222222]"
                >
                  EMAIL
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm text-[#222222] outline-none transition placeholder:text-[#999999] focus:border-[#EC0000]"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-[#222222]"
                >
                  MESSAGE
                </label>

                <textarea
                  id="message"
                  rows="5"
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-lg border border-black/15 bg-white px-4 py-3 text-sm text-[#222222] outline-none transition placeholder:text-[#999999] focus:border-[#EC0000]"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#EC0000] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C90000]"
              >
                <Send size={16} />
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactPanel;
