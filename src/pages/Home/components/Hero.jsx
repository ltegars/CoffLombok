import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useInView, animate } from "framer-motion";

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

function Hero() {
  const videoRef = useRef(null);

  // Putar video hanya saat terlihat (IntersectionObserver), pause saat di luar viewport.
  // Menghindari decode/download yang tidak perlu dan menghemat baterai di mobile.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    video.muted = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            // Autoplay ditahan browser — poster tetap tampil sebagai fallback.
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background Video — file sudah di-flip horizontal saat transcode,
          jadi tidak perlu lagi class scale-x-[-1]. Poster tampil instan
          sementara video dimuat, dan preload="metadata" menjaga video
          tidak bersaing bandwidth dengan JS/CSS kritis. */}
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 h-full w-full object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        poster="/videos/hero-poster.webp"
        aria-hidden="true"
      >
        <source src="/videos/hero2.mp4" type="video/mp4" />
      </video>

      {/* Overlay & Content Container */}
      <div className="relative z-10 flex min-h-screen w-full items-center justify-center bg-black/50 px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex w-full max-w-6xl items-center">
          {/* Animasi masuk memakai CSS murni (index.css: .hero-rise/.hero-lcp).
              H1 — elemen LCP — tidak lagi mulai dari opacity: 0, sehingga teks
              langsung ter-paint saat React mount tanpa menunggu JS animasi. */}
          <div className="flex max-w-2xl flex-col items-start text-left">
            {/* Badge */}
            <span
              className="hero-rise inline-flex items-center rounded-full border border-white/25 bg-white/12 px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-white backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs md:text-sm"
              style={{ animationDelay: "0.05s" }}
            >
              LOCAL COFFEE • ELECTRIC BIKES • LOMBOK
            </span>

            {/* Heading (elemen LCP) — selalu terlihat, hanya animasi transform */}
            <h1
              className="hero-lcp mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl"
              style={{ animationDelay: "0.1s" }}
            >
              Discover Lombok's <br className="hidden sm:inline" />
              Mobile Coffee Experience
            </h1>

            {/* Description */}
            <p
              className="hero-rise mt-4 max-w-xl text-base text-white/85 sm:mt-6 sm:text-lg sm:leading-relaxed"
              style={{ animationDelay: "0.25s" }}
            >
              Explore local coffee bike brands, discover their signature drinks,
              and connect with them directly.
            </p>

            {/* CTA Buttons */}
            <div
              className="hero-rise mt-8 flex w-full flex-row-reverse gap-3.5 sm:w-auto sm:flex-row sm:items-center"
              style={{ animationDelay: "0.4s" }}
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
            </div>

            {/* Stats dengan Animated Count-Up */}
            <div
              className="hero-rise mt-10 flex flex-wrap items-center gap-6 sm:mt-12 sm:gap-10 lg:gap-14"
              style={{ animationDelay: "0.55s" }}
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
