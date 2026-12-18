import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  ChevronDown,
} from "lucide-react";
import { weddingData } from "../data/weddingData";
import { EthiopianCrossIcon } from "./Ornaments";
import Reveal from "./Reveal";

function isPlaceholder(value) {
  if (!value || typeof value !== "string") return true;
  const trimmed = value.trim();
  return (
    trimmed.length === 0 || (trimmed.startsWith("[") && trimmed.endsWith("]"))
  );
}

function getGoogleMapsUrl(customUrl, venue, address) {
  if (customUrl && /^https?:\/\//i.test(customUrl.trim())) {
    return customUrl.trim();
  }
  const validParts = [venue, address].filter((part) => !isPlaceholder(part));
  if (validParts.length === 0) return null;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    validParts.join(", ")
  )}`;
}

function getGoogleMapsEmbedUrl(venue, address) {
  const validParts = [venue, address].filter((part) => !isPlaceholder(part));
  if (validParts.length === 0) return null;
  return `https://maps.google.com/maps?q=${encodeURIComponent(
    validParts.join(", ")
  )}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}

/**
 * Intertwined golden wedding rings crest inspired by classic stationery.
 */
function IntertwinedGoldRings() {
  return (
    <svg
      viewBox="0 0 110 62"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-14 sm:w-16 h-auto drop-shadow-[0_4px_10px_rgba(184,134,11,0.28)]"
    >
      <defs>
        <linearGradient id="ringGoldA" x1="12" y1="8" x2="62" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF3C4" />
          <stop offset="30%" stopColor="#F2CE68" />
          <stop offset="65%" stopColor="#DAA520" />
          <stop offset="100%" stopColor="#9B7006" />
        </linearGradient>
        <linearGradient id="ringGoldB" x1="48" y1="8" x2="98" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9B7006" />
          <stop offset="35%" stopColor="#DAA520" />
          <stop offset="70%" stopColor="#F7DC88" />
          <stop offset="100%" stopColor="#FFF5CC" />
        </linearGradient>
      </defs>
      {/* Left Ring */}
      <ellipse
        cx="41"
        cy="31"
        rx="22"
        ry="21"
        stroke="url(#ringGoldA)"
        strokeWidth="5.5"
      />
      <ellipse
        cx="41"
        cy="31"
        rx="22"
        ry="21"
        stroke="#FFF8DC"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Right Ring */}
      <ellipse
        cx="69"
        cy="31"
        rx="22"
        ry="21"
        stroke="url(#ringGoldB)"
        strokeWidth="5.5"
      />
      <ellipse
        cx="69"
        cy="31"
        rx="22"
        ry="21"
        stroke="#FFF8DC"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      {/* Interlock overlap arc so rings genuinely link */}
      <path
        d="M52 14.5C58 19 61.5 25.5 62 32"
        stroke="url(#ringGoldA)"
        strokeWidth="5.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Four-corner placement configuration so the uploaded golden floral border
 * frames every side cleanly without duplicating JSX.
 */
const FLOWER_CORNERS = [
  {
    id: "top-left",
    positionClass: "top-0 left-0",
    flipClass: "",
    offset: { x: -10, y: -10 },
    delay: 0,
  },
  {
    id: "top-right",
    positionClass: "top-0 right-0",
    flipClass: "scale-x-[-1]",
    offset: { x: 10, y: -10 },
    delay: 0.06,
  },
  {
    id: "bottom-left",
    positionClass: "bottom-0 left-0",
    flipClass: "scale-y-[-1]",
    offset: { x: -10, y: 10 },
    delay: 0.1,
  },
  {
    id: "bottom-right",
    positionClass: "bottom-0 right-0",
    flipClass: "-scale-100",
    offset: { x: 10, y: 10 },
    delay: 0.14,
  },
];

const FLOWER_MASK_STYLE = {
  WebkitMaskImage:
    "radial-gradient(96% 96% at 10% 8%, #000 48%, rgba(0,0,0,0.5) 70%, transparent 94%)",
  maskImage:
    "radial-gradient(96% 96% at 10% 8%, #000 48%, rgba(0,0,0,0.5) 70%, transparent 94%)",
};

/**
 * Symmetrical gold scrollwork flourish divider matching the inspiration card.
 */
function GoldScrollDivider({ wide = false }) {
  return (
    <div className="flex items-center justify-center gap-3 w-full max-w-md mx-auto">
      <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#DAA520]/55 to-[#DAA520]" />
      <svg
        viewBox="0 0 120 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${wide ? "w-28" : "w-20"} h-auto text-[#C69A3D] shrink-0`}
      >
        {/* Center Blossom */}
        <path
          d="M60 4C62.5 8 64 11 60 15C56 11 57.5 8 60 4Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="#DAA520"
          fillOpacity="0.22"
        />
        <circle cx="60" cy="18" r="2" fill="#DAA520" />
        {/* Left & Right Symmetrical Scrolls */}
        <path
          d="M55 14C46 8 36 8 30 14C26 18 29 22 34 21C38 20 39 16 36 14M28 15C20 12 12 14 4 14"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M65 14C74 8 84 8 90 14C94 18 91 22 86 21C82 20 81 16 84 14M92 15C100 12 108 14 116 14"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex-1 h-px bg-gradient-to-l from-transparent via-[#DAA520]/55 to-[#DAA520]" />
    </div>
  );
}

function LocationCardBlock({
  badge,
  title,
  time,
  programNote,
  venue,
  address,
  mapUrl,
}) {
  const [showMapPreview, setShowMapPreview] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const directMapUrl = getGoogleMapsUrl(mapUrl, venue, address);
  const embedUrl = getGoogleMapsEmbedUrl(venue, address);

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.25 }}
      className="relative bg-white/80 border border-[#DAA520]/45 shadow-[0_8px_24px_rgba(218,165,32,0.08)] hover:border-[#DAA520] p-3.5 sm:p-4 text-center flex flex-col justify-between transition-colors"
    >
      <div>
        <p className="text-[10px] font-medium tracking-wide text-[#9A742B]">
          {badge}
        </p>
        <h3 className="mt-0.5 font-serif text-lg sm:text-xl font-semibold text-[#2E221B]">
          {title}
        </h3>

        <span
          aria-hidden="true"
          className="my-2 block w-10 h-px bg-gradient-to-r from-transparent via-[#DAA520] to-transparent mx-auto"
        />

        <div className="space-y-1 text-xs text-[#59463B]">
          <p className="inline-flex items-center justify-center gap-1.5 font-medium text-[#2E221B]">
            <Clock className="w-3.5 h-3.5 text-[#DAA520]" />
            <span>{time}</span>
          </p>

          {programNote && (
            <p className="text-[11px] text-[#6D584B]">{programNote}</p>
          )}

          <div className="pt-0.5">
            <p className="font-serif text-sm sm:text-base font-medium text-[#2E221B] leading-snug">
              {venue}
            </p>
            <p className="mt-0.5 text-[11px] text-[#6D584B] flex items-center justify-center gap-1">
              <MapPin className="w-3 h-3 text-[#DAA520] shrink-0" />
              <span>{address}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Location Map Controls */}
      <div className="mt-3 pt-2.5 border-t border-[#DAA520]/25 flex flex-col items-center gap-2">
        {directMapUrl ? (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={directMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gradient-to-r from-[#C87654] to-[#DAA520] hover:from-[#AE5F3F] hover:to-[#B8860B] border border-[#F2CE68]/60 text-white text-[11px] font-medium shadow-2xs transition-all"
            >
              <MapPin className="w-3 h-3" />
              <span>በ Google Maps ይክፈቱ</span>
              <ExternalLink className="w-3 h-3 opacity-85" />
            </a>

            {embedUrl && (
              <button
                type="button"
                onClick={() => setShowMapPreview((prev) => !prev)}
                aria-expanded={showMapPreview}
                className="inline-flex items-center gap-1 px-3 py-1.5 border border-[#DAA520]/50 bg-white hover:bg-[#FDF6F0] text-[#2E221B] text-[11px] font-medium transition-colors cursor-pointer"
              >
                <span>{showMapPreview ? "ካርታ ደብቅ" : "ካርታ እዚህ ይመልከቱ"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${showMapPreview ? "rotate-180" : ""
                    }`}
                />
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#FDF6F0] text-[#6D584B] border border-[#E8D6C5] text-[11px]">
              <MapPin className="w-3.5 h-3.5 text-[#C87654]" />
              <span>የቦታው ካርታ (Google Maps)</span>
            </span>
            <p className="text-[11px] text-[#6D584B] italic">
              አድራሻው በ weddingData.js ሲሞላ ካርታው ይከፈታል
            </p>
          </div>
        )}

        <AnimatePresence initial={false}>
          {showMapPreview && embedUrl && (
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, height: 0 }
              }
              animate={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, height: "auto" }
              }
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0 }
              }
              transition={{ duration: 0.28 }}
              className="w-full overflow-hidden"
            >
              <div className="mt-2 border border-[#DAA520]/45 overflow-hidden bg-[#F5DEC9]">
                <iframe
                  title={`${title} ካርታ`}
                  src={embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-44 border-0"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function InvitationCard() {
  const { groom, bride, wedding, invitationCard } = weddingData;
  const prefersReducedMotion = useReducedMotion();
  const churchMapLink = getGoogleMapsUrl(
    wedding.churchMapUrl,
    wedding.church,
    wedding.churchAddress
  );
  const receptionMapLink = getGoogleMapsUrl(
    wedding.receptionMapUrl,
    wedding.receptionVenue,
    wedding.receptionAddress
  );

  return (
    <section
      id="invitation"
      className="relative overflow-hidden scroll-mt-16 py-8 sm:py-10 px-4 sm:px-8 bg-[#F9E8DA]"
    >
      <div className="max-w-5xl mx-auto">
        <Reveal>
          {/* Classic Royal Ivory Stationery Invitation Card */}
          <article className="relative bg-[#FCF9F3] border border-[#DAA520]/45 shadow-[0_24px_60px_rgba(184,134,11,0.15)] overflow-hidden">
            {/* Subtle Warm Paper Radial Vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.75)_0%,rgba(249,232,218,0.28)_100%)]"
            />

            {/* Crisp Double Gold Rectangular Stationery Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 sm:inset-4 border border-[#DAA520]/70 z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3.5 sm:inset-5 border border-[#DAA520]/30 z-10"
            />

            {/* Golden Floral Framing on All Four Sides */}
            {FLOWER_CORNERS.map((corner) => (
              <div
                key={corner.id}
                aria-hidden="true"
                className={`pointer-events-none select-none absolute ${corner.positionClass} ${corner.flipClass} w-32 sm:w-44 md:w-52 z-20`}
              >
                <motion.img
                  src="/images/invitation-flower.jpg"
                  alt=""
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: corner.offset.x, y: corner.offset.y }
                  }
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.85,
                    delay: corner.delay,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={FLOWER_MASK_STYLE}
                  className="w-full h-auto mix-blend-multiply brightness-[1.07] contrast-[1.04]"
                />
              </div>
            ))}

            {/* Main Invitation Typography & Details — Uniform Even Spacing & Centered */}
            <div className="relative z-30 py-8 sm:py-10 px-6 sm:px-12 md:px-14 flex flex-col items-center justify-center text-center gap-3.5 sm:gap-4">
              <h2 className="font-serif text-base sm:text-xl font-semibold text-[#8C6828] tracking-wide max-w-2xl mx-auto leading-relaxed">
                {invitationCard.blessingLine}
              </h2>

              {/* Thin Gold Rule with Center Pearl Dot */}
              <div className="w-full max-w-xs mx-auto flex items-center justify-center gap-2">
                <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#DAA520]/65" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#DAA520]" />
                <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#DAA520]/65" />
              </div>

              <p className="font-serif text-base sm:text-lg font-medium text-[#8C6828] tracking-wide max-w-2xl mx-auto leading-relaxed">
                {invitationCard.message}
              </p>

              {/* Groom, Conjunction, and Bride Names (Each on its own line, evenly spaced) */}
              <div className="w-full flex flex-col items-center justify-center text-center gap-1.5">
                <p className="font-serif text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold text-[#7A5922] break-words leading-snug">
                  {"የአቶ " + groom.name}
                </p>

                <div className="inline-flex items-center justify-center gap-2.5">
                  <span className="w-6 h-px bg-[#DAA520]/70" />
                  <span className="font-serif italic text-base sm:text-lg text-[#9A742B]">
                    እና
                  </span>
                  <span className="w-6 h-px bg-[#DAA520]/70" />
                </div>

                <p className="font-serif text-2xl sm:text-3xl lg:text-[2.15rem] font-semibold text-[#7A5922] break-words leading-snug">
                  {"የወይዘሪት " + bride.name}
                </p>
              </div>

              <p className="font-serif text-sm sm:text-base font-medium text-[#8C6828] tracking-wide max-w-2xl mx-auto leading-relaxed">
                {invitationCard.message2}
              </p>

              <p className="w-full text-right font-serif text-sm sm:text-base font-medium text-[#8C6828] tracking-wide">

                <span>ቤተሰቦቻቸው</span>
              </p>

              {/* Church Program & Reception Details with Maps (Unchanged Inputs) */}
              {/* <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 text-center">
                <LocationCardBlock
                  badge="ክፍል 1 · የቤተ ክርስቲያን ፕሮግራም"
                  title="የቤ/ክ ሥርዓት"
                  time={wedding.time}
                  programNote={wedding.churchProgramSummary}
                  venue={wedding.church}
                  address={wedding.churchAddress}
                  mapUrl={wedding.churchMapUrl}
                />

                <LocationCardBlock
                  badge="ክፍል 2 · የምሳ ግብዣ"
                  title="የምሳ ግብዣ"
                  time={wedding.receptionTime}
                  programNote="ከሥርዓተ ቁርባኑ በኋላ በአዳራሹ እንገናኛለን"
                  venue={wedding.receptionVenue}
                  address={wedding.receptionAddress}
                  mapUrl={wedding.receptionMapUrl}
                />
              </div> */}

              {/* Closing Blessing & Bottom Flourish */}



              {/* Locations at the Bottom: አድራሻዎች -> URL 1 & URL 2 */}
              {(churchMapLink || receptionMapLink) && (
                <div className="w-full max-w-xl mx-auto pt-1 flex flex-col items-center justify-center gap-2">
                  <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#8C6828] tracking-wide">
                    <MapPin className="w-3.5 h-3.5 text-[#DAA520]" />
                    <span>አድራሻዎች</span>
                  </p>

                  <div className="flex flex-col items-center justify-center gap-2 w-full">
                    {churchMapLink && (
                      <a
                        href={churchMapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 hover:bg-[#F9E8DA] border border-[#DAA520]/55 text-[11px] sm:text-xs font-medium text-[#7A5922] shadow-2xs transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#DAA520] shrink-0" />
                        <span>{wedding.church}</span>
                        <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
                      </a>
                    )}

                    {receptionMapLink && (
                      <a
                        href={receptionMapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-white/90 hover:bg-[#F9E8DA] border border-[#DAA520]/55 text-[11px] sm:text-xs font-medium text-[#7A5922] shadow-2xs transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#C87654] shrink-0" />
                        <span>{wedding.receptionVenue}</span>
                        <ExternalLink className="w-3 h-3 opacity-80 shrink-0" />
                      </a>
                    )}
                  </div>
                </div>
              )}
              <p className="font-serif italic text-base sm:text-lg text-[#8C6828]">
                «{invitationCard.closingBlessing}»
              </p>
              <GoldScrollDivider wide />

            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
