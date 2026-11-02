import { motion } from "framer-motion";
import { MapPin, Mail, Send } from "lucide-react";
import { FaInstagram, FaWhatsapp, FaTiktok } from "react-icons/fa";

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

function ContactPanel() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Logika submit form di sini
  };

  return (
    <section className="px-6 pb-20 pt-8">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={cardVariants}
        className="mx-auto max-w-300 rounded-2xl border border-black/10 bg-[#FAF9F7] p-8 shadow-sm md:p-10 lg:p-12"
      >
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          
          {/* ================= LEFT: Contact Info ================= */}
          <div className="relative border-b border-black/10 pb-10 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-12">
            <h2 className="text-2xl font-bold tracking-tight text-[#222222]">
              CONTACT INFORMATION
            </h2>

            {/* Location */}
            <div className="mt-8 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm">
                <MapPin
                  size={18}
                  strokeWidth={1.8}
                  className="text-[#3A2A20]"
                />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                  Location
                </span>

                <p className="mt-1 text-sm font-semibold text-[#222222]">
                  Mataram, Lombok
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="mt-6 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm">
                <Mail size={18} strokeWidth={1.8} className="text-[#3A2A20]" />
              </div>

              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
                  Email
                </span>

                <p className="mt-1 text-sm font-semibold text-[#222222]">
                  hello@coffeehublombok.com
                </p>
              </div>
            </div>

            {/* Follow Us */}
            <div className="mt-10 border-t border-black/10 pt-7">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#222222]">
                FOLLOW US
              </h3>

              <div className="mt-5 flex items-center gap-3">
                <a
                  href="https://www.instagram.com/tgr__18/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#3A2A20] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E1306C] hover:bg-[#E1306C] hover:text-white"
                >
                  <FaInstagram size={18} />
                </a>

                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#3A2A20] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white"
                >
                  <FaWhatsapp size={18} />
                </a>

                <a
                  href="https://www.tiktok.com/@tegar866?is_from_webapp=1&sender_device=pc"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white text-[#3A2A20] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:bg-black hover:text-white"
                >
                  <FaTiktok size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* ================= RIGHT: Message Form ================= */}
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#222222]">
              SEND US A MESSAGE
            </h2>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#222222]"
                >
                  NAME
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm text-[#222222] outline-none transition placeholder:text-[#999999] focus:border-[#EC0000] focus:ring-2 focus:ring-[#EC0000]/10"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#222222]"
                >
                  EMAIL
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm text-[#222222] outline-none transition placeholder:text-[#999999] focus:border-[#EC0000] focus:ring-2 focus:ring-[#EC0000]/10"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#222222]"
                >
                  MESSAGE
                </label>

                <textarea
                  id="message"
                  rows="5"
                  placeholder="Write your message here..."
                  className="w-full resize-none rounded-lg border border-black/15 bg-white px-4 py-3 text-sm text-[#222222] outline-none transition placeholder:text-[#999999] focus:border-[#EC0000] focus:ring-2 focus:ring-[#EC0000]/10"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#EC0000] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#C90000] hover:shadow-lg active:scale-[0.99]"
              >
                <Send size={16} />
                SEND MESSAGE
              </button>
            </form>
          </div>

        </div>
      </motion.div>
    </section>
  );
}

export default ContactPanel;