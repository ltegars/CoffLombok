import { motion } from "framer-motion";

// Config Animasi Grid & Cards
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Jeda waktu muncul antar kartu
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

function MenuGrid({ menu }) {
  // Antisipasi jika data menu kosong/belum ada
  if (!menu || menu.length === 0) {
    return (
      <div className="py-20 text-center text-gray-500">
        Menu belum tersedia untuk brand ini.
      </div>
    );
  }

  return (
    <section className="w-full pb-24 pt-5">
      <div className="mx-auto w-full max-w-6xl">
        {/* Section Title */}
        <h2 className="mb-10 text-center text-2xl font-bold uppercase tracking-wider text-[#222222]">
          Our Menu
        </h2>

        {/* Menu Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {menu.map((item, index) => (
            <motion.article
              key={index}
              variants={cardVariants}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#3A2A20]/20 hover:shadow-lg"
            >
              {/* Image Container */}
              <div className="flex h-48 w-full items-center justify-center bg-[#FAF9F7] p-6 transition-colors duration-300 group-hover:bg-[#F2F0EB]">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  width="300"
                  height="300"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-md"
                />
              </div>

              {/* Text Content */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-base font-bold uppercase tracking-wide text-[#222222]">
                  {item.name}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#777777] line-clamp-3">
                  {item.description}
                </p>

                {/* Price Divider & Tag */}
                <div className="mt-5 flex items-center justify-between border-t border-black/5 pt-4">
                  <span className="text-base font-bold text-[#3A2A20]">
                    {item.price}
                  </span>

                  {/* Optional: Tombol / Ikon kecil (Bisa dihapus jika tidak perlu) */}
                  <span className="text-xs font-semibold text-[#EC0000] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    Must Try
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default MenuGrid;
