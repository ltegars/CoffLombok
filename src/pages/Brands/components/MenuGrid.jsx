function MenuGrid({ menu }) {
  return (
    <section className="px-6 pb-24 pt-5">
      <div className="mx-auto max-w-300">

        <h2 className="mb-8 text-center text-2xl font-bold uppercase">
          Menu
        </h2>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {menu.map((item, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-xl border border-black/10 bg-white"
            >

              <div className="h-37.5 p-2 border-b border-black/8">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="p-4">

                <h3 className="text-base font-bold uppercase">
                  {item.name}
                </h3>

                <p className="mt-1 text-sm text-[#777777]">
                  {item.description}
                </p>

                <p className="mt-3 text-sm font-bold text-[#3A2A20]">
                  {item.price}
                </p>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  );
}

export default MenuGrid;