import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand, Images } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { EthiopianCrossIcon } from "./Ornaments";
import WeddingImage from "./WeddingImage";
import Reveal from "./Reveal";

function getBentoGridClass(idx) {
  if (idx === 0) {
    return "sm:col-span-2 md:col-span-7 md:row-span-2";
  }
  if (idx === 1 || idx === 2) {
    return "sm:col-span-1 md:col-span-5";
  }
  return "sm:col-span-1 md:col-span-4";
}

function getPhotoAspectClass(idx) {
  if (idx === 0) return "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[420px]";
  if (idx === 1 || idx === 2) return "aspect-[4/3] md:aspect-[16/10]";
  return "aspect-[4/5]";
}

export default function Gallery() {
  const { gallery } = weddingData;
  const items = gallery.items;
  const [selectedIndex, setSelectedIndex] = useState(null);
  const prefersReducedMotion = useReducedMotion();

  const selectedItem =
    selectedIndex !== null ? items[selectedIndex] ?? null : null;

  const openLightbox = (index) => setSelectedIndex(index);
  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || items.length === 0) return null;
      return (prev - 1 + items.length) % items.length;
    });
  }, [items.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || items.length === 0) return null;
      return (prev + 1) % items.length;
    });
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") showPrev();
      else if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="gallery"
      aria-label="የሰርጉ የፎቶ ማዕከል"
      className="relative overflow-hidden scroll-mt-16 py-16 sm:py-24 px-4 sm:px-8 bg-gradient-to-b from-[#FDF6F0] via-[#FBF0E4] to-[#FDF6F0] border-t border-[#DAA520]/35"
    >
      {/* Subtle Ambient Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(218,165,32,0.11)_0%,transparent_70%)]"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B8860B]">

            <span>{gallery.eyebrow}</span>
          </div>

          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#2E221B]">
            {gallery.heading}
          </h2>


        </Reveal>


        {/* Museum-Framed Editorial Bento Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-5">
          {items.map((item, idx) => {
            const gridSpan = getBentoGridClass(idx);
            const aspectClass = getPhotoAspectClass(idx);

            return (
              <motion.figure
                key={item.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 18, scale: 0.98 }
                }
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.06, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`group relative rounded-2xl bg-white p-2.5 sm:p-3 border border-[#DAA520]/45 shadow-[0_16px_40px_rgba(218,165,32,0.12)] hover:border-[#DAA520] hover:shadow-[0_22px_52px_rgba(218,165,32,0.20)] transition-all duration-300 flex flex-col ${gridSpan}`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(idx)}
                  aria-label={`${item.alt || "የሰርግ ፎቶ"} — በትልቁ ይመልከቱ`}
                  className="relative flex-1 flex flex-col w-full h-full text-left cursor-pointer focus-visible:outline-none"
                >
                  {/* Matted Photograph Window */}
                  <div
                    className={`relative w-full overflow-hidden rounded-xl border border-[#DAA520]/30 ${aspectClass} flex-1`}
                  >
                    <WeddingImage
                      src={item.src}
                      alt={item.alt}
                      objectPosition="object-[center_18%]"
                      className="w-full h-full"
                      imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Floating Hover Expand Crest */}
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs border border-[#DAA520]/60 text-[#B8860B] flex items-center justify-center shadow-sm opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <Expand className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Interactive Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-[#2E221B]/92 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl flex items-center justify-between text-[#FDF6F0] mb-3"
            >
              <div className="flex items-center gap-2 text-xs">

                <span className="text-[#F2CE68] font-medium">
                  {selectedIndex + 1} / {items.length}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="ፎቶ ዝጋ"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#DAA520]/30 border border-[#DAA520]/55 text-[#FDF6F0] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Main Lightbox Frame */}
            <motion.div
              key={selectedItem.id}
              onClick={(e) => e.stopPropagation()}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.96 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.96 }
              }
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-4xl rounded-2xl bg-white border border-[#DAA520]/75 p-3 sm:p-4 shadow-[0_28px_80px_rgba(0,0,0,0.45)]"
            >
              <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#FDF6F0] border border-[#DAA520]/30">
                <WeddingImage
                  src={selectedItem.src}
                  alt={selectedItem.alt}
                  loading="eager"
                  objectPosition="object-[center_18%]"
                  className="w-full h-full"
                  imgClassName="object-contain bg-[#2E221B]/5"
                />
              </div>

              {/* Left / Right Navigation Arrows */}
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="ቀዳሚ ፎቶ"
                    className="absolute left-3 sm:-left-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FDF6F0]/90 hover:bg-white border border-[#DAA520]/70 text-[#2E221B] flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="ቀጣይ ፎቶ"
                    className="absolute right-3 sm:-right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FDF6F0]/90 hover:bg-white border border-[#DAA520]/70 text-[#2E221B] flex items-center justify-center shadow-md transition-transform hover:scale-105 cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </motion.div>

            {/* Thumbnail Strip */}
            {items.length > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="mt-4 flex items-center gap-2 overflow-x-auto max-w-full py-1 px-2"
              >
                {items.map((thumb, idx) => {
                  const isCurrent = idx === selectedIndex;
                  return (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      aria-label={thumb.caption}
                      className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg shrink-0 overflow-hidden border-2 transition-all cursor-pointer ${isCurrent
                        ? "border-[#DAA520] scale-105 shadow-[0_0_0_2px_rgba(218,165,32,0.5)]"
                        : "border-white/25 opacity-65 hover:opacity-100"
                        }`}
                    >
                      <WeddingImage
                        src={thumb.src}
                        alt=""
                        objectPosition="object-[center_18%]"
                        className="w-full h-full"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
