import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useInView, animate } from "framer-motion";

// Helper Component untuk Animasi Angka (Count-Up)
function Counter({ from = 0, to, duration = 2, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView && ref.current) {
      const controls = animate(from, to, {
        duration: duration,
        ease: "easeOut",
        onUpdate(value) {
          if (ref.current) {
            ref.current.textContent = Math.floor(value) + suffix;
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, from, to, duration, suffix]);

  return <span ref={ref}>{from}{suffix}</span>;
}

// Config utama untuk efek Staggered
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// Config untuk tiap elemen
const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.215, 0.61, 0.355, 1],
    },
  },
};

function Hero() {
  const videoRef = useRef(null);

  // Memaksa video langsung diputar tanpa tertahan delay React/Browser
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch((error) => {
        console.log("Autoplay ditahan oleh browser:", error);
      });
    }
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 h-full w-full scale-x-[-1] object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/videos/hero2.mp4" type="video/mp4" />
      </video>

      {/* Overlay & Content Container */}
      <div className="relative z-10 flex min-h-screen w-full items-center justify-center bg-black/50 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex w-full max-w-6xl items-center">
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex max-w-2xl flex-col items-start text-left"
          >
            {/* Badge */}
            <motion.span
              variants={itemVariants}
              className="inline-flex items-center rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-white backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs md:text-sm"
            >
              LOCAL COFFEE • ELECTRIC BIKES • LOMBOK
            </motion.span>

            {/* Heading */}
            <motion.h1
              variants={itemVariants}
              className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Discover Lombok's <br className="hidden sm:inline" />
              Mobile Coffee Experience
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-4 max-w-xl text-base text-white/85 sm:mt-6 sm:text-lg sm:leading-relaxed"
            >
              Explore local coffee bike brands, discover their signature drinks,
              and connect with them directly.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex w-full flex-row-reverse gap-3.5 sm:w-auto sm:flex-row sm:items-center"
            >
              <Link
                to="/brands"
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#ec0000] px-6 text-sm font-semibold text-white transition-all duration-250 ease-in-out hover:-translate-y-0.5 hover:bg-[#c90000] sm:w-auto"
              >
                Explore Brands
              </Link>

              <Link
                to="/about-us"
                className="inline-flex h-12 w-full items-center justify-center rounded-full border border-white/70 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-all duration-250 ease-in-out hover:-translate-y-0.5 hover:bg-white hover:text-[#1a1a1a] sm:w-auto"
              >
                Learn More
              </Link>
            </motion.div>

            {/* Stats dengan Animated Count-Up */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap items-center gap-6 sm:mt-12 sm:gap-10 lg:gap-14"
            >
              <div className="flex items-center gap-2">
                <strong className="text-2xl font-bold leading-none text-white sm:text-3xl">
                  <Counter to={6} suffix="+" duration={1.8} />
                </strong>
                <span className="text-xs text-white/75 sm:text-sm">
                  Brands
                </span>
              </div>

              <div className="flex items-center gap-2">
                <strong className="text-2xl font-bold leading-none text-white sm:text-3xl">
                  <Counter to={60} suffix="+" duration={2} />
                </strong>
                <span className="text-xs text-white/75 sm:text-sm">
                  Drinks
                </span>
              </div>

              <div className="flex items-center gap-2">
                <strong className="text-2xl font-bold leading-none text-white sm:text-3xl">
                  <Counter to={90} suffix="%" duration={2.2} />
                </strong>
                <span className="text-xs text-white/75 sm:text-sm">
                  Electric Bikes
                </span>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Hero;