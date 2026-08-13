import coffeeBean from "../../../assets/images/coffee-bean2.svg";

function ContactHero() {
  return (
    <section className="relative overflow-hidden px-6 pb-14 pt-36 bg-[#FBFAF9]">

      {/* Decorative coffee beans */}
      <img
        src={coffeeBean}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 bottom-0 w-36 scale-x-[-1] rotate-[-10deg]"
      />

      <img
        src={coffeeBean}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-15 w-40 rotate-[-10deg]"
      />

      {/* Content */}
      <div className="mx-auto max-w-300 text-center">

        <span className="text-sm font-semibold text-[#EC0000]">
          GET IN TOUCH
        </span>

        <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#111111] md:text-6xl">
          We'd love to hear from you.
        </h1>

        <p className="mx-auto mt-6 max-w-130 text-base leading-7 text-[#777777] md:text-lg">
          Have a question, suggestion, or want your coffee brand
          featured on Coffee Hub?
        </p>

      </div>
    </section>
  );
}

export default ContactHero;