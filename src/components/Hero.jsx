import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Calendar } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { EthiopianCrossIcon } from "./Ornaments";
import WeddingImage from "./WeddingImage";

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { hero, groom, bride, wedding, welcome, meta } = weddingData;

  const fadeUp = (delay = 0, yOffset = 18) =>
    prefersReducedMotion
      ? {}
      : {
        initial: { opacity: 0, y: yOffset },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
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
      className="relative mt-14 sm:mt-16 bg-[#FDF6F0] pb-6 sm:pb-10"
    >
      {/* Main Hero Canvas */}
      <div className="relative md:min-h-[650px] lg:min-h-[700px] flex flex-col md:flex-row md:items-center bg-[#F9E8DA] border-b border-[#DAA520]/45 overflow-hidden">
        {/* Ambient Breathing Champagne-Gold Aura */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.08, 1], opacity: [0.45, 0.78, 0.45] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[radial-gradient(circle,rgba(218,165,32,0.28)_0%,rgba(249,232,218,0)_70%)] z-0"
          />
        )}

        {/* Delicate Floating Gold Glints */}
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none hidden md:block absolute inset-0 z-10 overflow-hidden"
          >
            {[
              { top: "18%", left: "10%", delay: 0, dur: 4.8 },
              { top: "74%", left: "22%", delay: 1.2, dur: 5.6 },
              { top: "24%", left: "44%", delay: 0.7, dur: 5.2 },
            ].map((glint, idx) => (
              <motion.span
                key={idx}
                style={{ top: glint.top, left: glint.left }}
                animate={{
                  y: [0, -10, 0],
                  opacity: [0.25, 0.75, 0.25],
                  scale: [0.9, 1.2, 0.9],
                }}
                transition={{
                  duration: glint.dur,
                  delay: glint.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute w-1.5 h-1.5 rotate-45 bg-[#DAA520]/80 shadow-[0_0_8px_rgba(218,165,32,0.9)]"
              />
            ))}
          </div>
        )}

        {/* Mobile Couple Portrait (shows full width so both Groom & Bride are clearly visible) */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, scale: 1.05 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="md:hidden relative w-full aspect-[16/10] bg-[#F5DEC9] overflow-hidden"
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
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F9E8DA] via-[#F9E8DA]/60 to-transparent"
          />
        </motion.div>

        {/* Desktop Right-Aligned HD Couple Portrait */}
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, scale: 1.07 }
          }
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:block absolute inset-0 z-0"
        >
          <div className="w-full h-full md:ml-auto md:w-[72%] lg:w-[68%]">
            <WeddingImage
              src={hero.image}
              alt={hero.imageAlt}
              loading="eager"
              objectPosition="object-[center_10%]"
              isBackground
              className="w-full h-full"
            />
          </div>

          {/* Warm Peach Left Editorial Fade */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#F9E8DA] via-[#F9E8DA]/92 via-38% to-transparent to-68%"
          />
          {/* Subtle Warm Bottom Vignette */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-22 bg-gradient-to-t from-[#F9E8DA]/40 to-transparent"
          />
        </motion.div>

        {/* Subtle Inner Antique-Gold Hairline Border Frame (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-4 lg:inset-6 border border-[#DAA520]/30 z-10"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-14 pt-5 pb-14 md:py-24">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            {/* Left Editorial Headline + Dual Buttons */}
            <div className="max-w-xl text-center md:text-left mx-auto md:mx-0">
              {/* Ethiopian Orthodox Cross Emblem */}




              <div>
                <motion.p
                  {...fadeUp(0.08, 12)}
                  className="inline-flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#B8860B]"
                >
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block w-6 h-px bg-gradient-to-r from-transparent to-[#DAA520]"
                  />
                  <motion.p
                    {...fadeUp(0.46, 14)}
                    className="mt-4 text-xs sm:text-sm leading-relaxed text-[#59463B] max-w-md mx-auto md:mx-0"
                  >
                    {hero.eyebrow}
                  </motion.p>

                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-block w-6 h-px bg-gradient-to-l from-transparent to-[#DAA520]"
                  />
                </motion.p>
              </div>

              <h1 className="mt-3 sm:mt-4 font-serif text-[#2E221B] leading-[1.12] tracking-tight">
                <motion.span
                  {...fadeUp(0.16, 18)}
                  className="block text-3xl sm:text-5xl lg:text-[3.6rem] font-semibold"
                >
                  {groom.name}
                </motion.span>

                <motion.span
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, scale: 0.9 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-flex items-center justify-center md:justify-start gap-3 my-1.5"
                >
                  <span
                    aria-hidden="true"
                    className="w-7 h-px bg-gradient-to-r from-transparent to-[#DAA520]"
                  />
                  <span className="italic text-2xl sm:text-[1.75rem] font-medium text-[#DAA520]">
                    {hero.conjunction}
                  </span>
                  <span
                    aria-hidden="true"
                    className="w-7 h-px bg-gradient-to-l from-transparent to-[#DAA520]"
                  />
                </motion.span>

                <motion.span
                  {...fadeUp(0.36, 18)}
                  className="block text-3xl sm:text-5xl lg:text-[3.6rem] font-semibold"
                >
                  {bride.name}
                </motion.span>
              </h1>

              <motion.p
                {...fadeUp(0.46, 14)}
                className="mt-4 text-xs sm:text-sm leading-relaxed text-[#59463B] max-w-md mx-auto md:mx-0"
              >
                {welcome.body}
              </motion.p>

              {/* Mobile Date Pill (visible below lg where floating card is hidden) */}
              <motion.div
                {...fadeUp(0.52, 12)}
                className="mt-4 lg:hidden inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDF6F0]/90 border border-[#DAA520]/60 text-[11px] font-medium text-[#B8860B] shadow-2xs"
              >
                <Calendar className="w-3.5 h-3.5 text-[#DAA520]" />
                <span>
                  ጥር 09 ቀን 2019 ዓ.ም &middot; {wedding.time}
                </span>
              </motion.div>

              {/* Dual CTA Buttons (Peach-Gold Shimmer Primary + Gold-Trimmed Outline Secondary) */}
              <motion.div
                {...fadeUp(0.58, 14)}
                className="mt-7 flex flex-wrap items-center justify-center md:justify-start gap-3"
              >
                <a
                  href="#invitation"
                  onClick={(e) => scrollTo(e, "#invitation")}
                  className="group relative overflow-hidden px-6 py-3 rounded-md bg-gradient-to-r from-[#C87654] via-[#DAA520] to-[#B8860B] hover:from-[#AE5F3F] hover:to-[#9B7006] border border-[#F2CE68]/75 text-white text-xs font-medium shadow-[0_10px_26px_rgba(218,165,32,0.32)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
                >
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: ["-120%", "220%"] }}
                      transition={{
                        duration: 3.2,
                        repeat: Infinity,
                        repeatDelay: 2.5,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg]"
                    />
                  )}
                  <span className="relative z-10">የጥሪ ካርዱን ይመልከቱ</span>
                </a>
                <a
                  href="#program"
                  onClick={(e) => scrollTo(e, "#program")}
                  className="px-6 py-3 rounded-md border border-[#DAA520]/75 bg-[#FDF6F0]/90 hover:bg-white hover:border-[#DAA520] hover:-translate-y-0.5 active:translate-y-0 text-[#2E221B] text-xs font-medium shadow-2xs transition-all duration-300"
                >
                  መርሐ ግብር
                </a>
              </motion.div>
            </div>

            {/* Right Floating Frosted Card */}
            <motion.div
              {...fadeUp(0.42, 20)}
              className="hidden lg:block self-end mb-4"
            >
              <motion.div
                animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
                }
                whileHover={prefersReducedMotion ? undefined : { y: -8 }}
                className="relative overflow-hidden w-[238px] rounded-xl bg-[#FDF6F0]/94 backdrop-blur-md p-5 shadow-[0_20px_50px_rgba(218,165,32,0.18)] border border-[#DAA520]/65 text-center"
              >
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#F2CE68] via-[#DAA520] to-[#B8860B]"
                />
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#B8860B]">

                  <span className="font-ethiopic">{meta.geezTitle}</span>
                </div>

                <p className="mt-2 font-serif text-3xl font-semibold text-[#2E221B]">
                  ጥር 09
                </p>
                <p className="text-xs font-medium text-[#6D584B]">
                  2019 ዓ.ም &middot; {wedding.time}
                </p>

                <div className="mt-4 pt-3 border-t border-[#DAA520]/30">
                  <a
                    href="#program"
                    onClick={(e) => scrollTo(e, "#program")}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#B8860B] hover:text-[#DAA520] transition-colors"
                  >
                    <span>መርሐ ግብር ይመልከቱ</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Centered Scroll Cue */}
        <motion.a
          href="#countdown"
          onClick={(e) => scrollTo(e, "#countdown")}
          aria-label="ወደ ታች ይሸብልሉ"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 z-20 items-center justify-center w-9 h-9 rounded-full bg-[#FDF6F0]/85 border border-[#DAA520]/60 text-[#DAA520] shadow-sm hover:bg-white hover:border-[#DAA520] transition-colors"
        >
          <motion.span
            animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
}
