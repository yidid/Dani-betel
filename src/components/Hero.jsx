import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { EthiopianCrossIcon } from "./Ornaments";
import WeddingImage from "./WeddingImage";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { hero, groom, bride, wedding, welcome, meta } = weddingData;

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
      };

  const scrollTo = (e, targetId) => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <section
      id="home"
      className="relative mt-14 sm:mt-16 bg-[#F9F8F6] pb-10 sm:pb-14"
    >
      {/* Main Hero Canvas */}
      <div className="relative md:min-h-[620px] lg:min-h-[660px] flex flex-col md:flex-row md:items-center bg-[#EFECE7] overflow-hidden">
        {/* Mobile Couple Portrait (shows full width so both Groom & Bride are clearly visible) */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.85 }}
          className="md:hidden relative w-full aspect-[16/10] bg-[#E2E4E7] overflow-hidden"
        >
          <WeddingImage
            src={hero.image}
            alt={hero.imageAlt}
            loading="eager"
            objectPosition="object-[50%_10%]"
            isBackground
            className="w-full h-full"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#EFECE7] to-transparent"
          />
        </motion.div>

        {/* Desktop Right-Aligned HD Couple Portrait */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9 }}
          className="hidden md:block absolute inset-0 z-0"
        >
          <div className="w-full h-full md:ml-auto md:w-[74%] lg:w-[70%]">
            <WeddingImage
              src={hero.image}
              alt={hero.imageAlt}
              loading="eager"
              objectPosition="object-[center_10%]"
              isBackground
              className="w-full h-full"
            />
          </div>

          {/* Warm Linen Left Fade (matches reference editorial hero) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#EFECE7] via-[#EFECE7]/88 via-36% to-transparent to-66%"
          />
        </motion.div>

        {/* Subtle Ethiopian Sefed Corner Accent */}
        <img
          src="/images/sefed-top-left.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute top-0 left-0 z-10 w-20 sm:w-28 lg:w-36 opacity-30 sm:opacity-45 object-contain"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-14 pt-6 pb-14 md:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            {/* Left Editorial Headline + Dual Buttons */}
            <div className="max-w-xl text-center md:text-left mx-auto md:mx-0">
              <motion.p
                {...fadeUp(0.05)}
                className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#7D6C65]"
              >
                {hero.eyebrow}
              </motion.p>

              <motion.h1
                {...fadeUp(0.14)}
                className="mt-3 sm:mt-4 font-serif text-[#262523] leading-[1.12] tracking-tight"
              >
                <span className="block text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold">
                  {groom.name}
                </span>
                <span className="italic  text-2xl font-lg text-[#B3746A] mr-2.5">
                  {hero.conjunction}


                </span>
                <span className="block text-3xl sm:text-5xl lg:text-[3.5rem] font-semibold mt-1">
                  {bride.name}
                </span>

              </motion.h1>

              <motion.p
                {...fadeUp(0.22)}
                className="mt-4 text-xs sm:text-sm leading-relaxed text-[#5D5954] max-w-md mx-auto md:mx-0"
              >
                {welcome.body}
              </motion.p>

              {/* Dual CTA Buttons (Terracotta Primary + Soft Outline Secondary) */}
              <motion.div
                {...fadeUp(0.3)}
                className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-3"
              >
                <a
                  href="#invitation"
                  onClick={(e) => scrollTo(e, "#invitation")}
                  className="px-6 py-3 rounded-md bg-[#B87A70] hover:bg-[#A1665D] text-white text-xs font-medium shadow-sm transition-colors"
                >
                  የጥሪ ካርዱን ይመልከቱ
                </a>
                <a
                  href="#program"
                  onClick={(e) => scrollTo(e, "#program")}
                  className="px-6 py-3 rounded-md border border-[#262523]/25 bg-white/75 hover:bg-white text-[#262523] text-xs font-medium transition-colors"
                >
                  መርሐ ግብር
                </a>
              </motion.div>
            </div>

            {/* Right Floating Frosted White Card (matches reference right promo card) */}
            <motion.div
              {...fadeUp(0.28)}
              className="hidden lg:block self-end mb-4"
            >
              <div className="w-[230px] rounded-xl bg-white/88 backdrop-blur-md p-5 shadow-[0_18px_45px_rgba(38,37,35,0.12)] border border-white/80 text-center">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#B3746A]">
                  <EthiopianCrossIcon className="w-4 h-4 text-[#B3746A]" />
                  <span className="font-ethiopic">{meta.geezTitle}</span>
                </div>

                <p className="mt-2 font-serif text-3xl font-semibold text-[#262523]">
                  ጥር 09
                </p>
                <p className="text-xs font-medium text-[#6C6963]">
                  2019 ዓ.ም &middot; {wedding.time}
                </p>

                <div className="mt-4 pt-3 border-t border-[#DEDAD3]/70">
                  <a
                    href="#program"
                    onClick={(e) => scrollTo(e, "#program")}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#262523] hover:text-[#B3746A] transition-colors"
                  >
                    <span>መርሐ ግብር ይመልከቱ</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Overlapping Floating White Wedding Info Bar (matches reference bottom bar) */}

    </section >
  );
}
