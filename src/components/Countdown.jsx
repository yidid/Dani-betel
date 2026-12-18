import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Calendar, Clock, MapPin, Heart } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { EthiopianCrossIcon } from "./Ornaments";
import Reveal from "./Reveal";

function calculateTimeLeft(targetIso) {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return { isPast: false, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    isPast: false,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const CALENDARS = {
  ethiopic: {
    id: "ethiopic",
    tabLabel: "ጥር 2019",
    monthTitle: "ጥር 2019 ዓ.ም",
    monthSubtitle: "January 2027",
    weekdays: ["እሁ", "ሰኞ", "ማክ", "ረቡ", "ሐሙ", "ዓር", "ቅዳ"],
    // Tir 1, 2019 E.C. = Saturday Jan 9, 2027 (index 6 in Sun-Sat)
    leadingEmpty: 6,
    totalDays: 30,
    weddingDay: 9,
    footerDate: "እሁድ ጥር 09 ቀን 2019 ዓ.ም",
  },
  gregorian: {
    id: "gregorian",
    tabLabel: "Jan 2027",
    monthTitle: "January 2027",
    monthSubtitle: "ጥር 2019 ዓ.ም",
    weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    // Jan 1, 2027 = Friday (index 5 in Sun-Sat)
    leadingEmpty: 5,
    totalDays: 31,
    weddingDay: 17,
    footerDate: "Sunday, January 17, 2027",
  },
};

function HandDrawnGoldCircle({ prefersReducedMotion }) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none absolute -inset-1.5 w-[calc(100%+12px)] h-[calc(100%+12px)]"
    >
      <motion.path
        d="M29 6C15.5 6.5 6.5 16.5 7 29C7.5 41.5 17 49.5 29.5 49C42 48.5 50 39 49.5 27C49 15 39 7.5 25 8.5"
        stroke="#DAA520"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.path
        d="M26 4.5C14 7 5 18 6 30.5C7 42.5 18 51 31 49.5"
        stroke="#F2CE68"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
        initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

function WeddingCalendarCard({ weddingTime }) {
  const [mode, setMode] = useState("ethiopic");
  const prefersReducedMotion = useReducedMotion();
  const cal = CALENDARS[mode];

  const cells = [
    ...Array.from({ length: cal.leadingEmpty }, () => null),
    ...Array.from({ length: cal.totalDays }, (_, i) => i + 1),
  ];

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ duration: 0.3 }}
      className="relative max-w-sm mx-auto w-full rounded-2xl bg-gradient-to-b from-white via-[#FFFDFB] to-[#FDF6F0] border border-[#DAA520]/60 shadow-[0_18px_46px_rgba(218,165,32,0.14)] overflow-hidden"
    >
      {/* Inner Champagne-Gold Keepsake Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 rounded-xl border border-[#DAA520]/25 z-0"
      />

      {/* Top Gold Accent Bar */}
      <div
        aria-hidden="true"
        className="relative z-10 h-1 w-full bg-gradient-to-r from-[#F2CE68] via-[#DAA520] to-[#B8860B]"
      />

      {/* Calendar Header */}
      <div className="relative z-10 px-4 pt-3.5 pb-3 bg-gradient-to-b from-[#F9E8DA]/65 to-transparent border-b border-[#DAA520]/25 flex items-center justify-between gap-2">
        <div className="text-left">
          <p className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#B8860B]">

            <span>Save The Date</span>
          </p>
          <h3 className="mt-0.5 font-serif text-lg sm:text-xl font-semibold text-[#2E221B] leading-tight">
            {cal.monthTitle}
          </h3>
          <p className="text-[10px] font-medium text-[#6D584B]">
            {cal.monthSubtitle}
          </p>
        </div>

        {/* Ethiopic / Gregorian Calendar Toggle */}
        <div
          role="group"
          aria-label="የቀን መቁጠሪያ ምርጫ"
          className="inline-flex rounded-full bg-white/90 border border-[#DAA520]/45 p-0.5 text-[10px] font-medium shadow-2xs shrink-0"
        >
          {Object.values(CALENDARS).map((option) => {
            const active = mode === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setMode(option.id)}
                className={`px-2 py-0.5 rounded-full transition-all cursor-pointer ${active
                  ? "bg-gradient-to-r from-[#C87654] to-[#DAA520] text-white shadow-2xs"
                  : "text-[#59463B] hover:text-[#2E221B]"
                  }`}
              >
                {option.tabLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="relative z-10 px-4 py-3.5">
        {/* Weekday Labels */}
        <div className="grid grid-cols-7 gap-1 mb-1.5 text-center">
          {cal.weekdays.map((day, idx) => (
            <span
              key={day}
              className={`text-[10px] font-semibold tracking-wide py-0.5 ${idx === 0 ? "text-[#DAA520]" : "text-[#6D584B]"
                }`}
            >
              {day}
            </span>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-y-1 gap-x-0.5 text-center">
          {cells.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="h-7 sm:h-8" />;
            }

            const isWeddingDay = day === cal.weddingDay;

            if (isWeddingDay) {
              return (
                <div
                  key={`day-${day}`}
                  className="relative h-7 sm:h-8 flex items-center justify-center"
                >
                  {/* Soft Peach-Gold Glow Behind Date */}
                  {!prefersReducedMotion && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.22, 1], opacity: [0.35, 0.12, 0.35] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#DAA520]/30 blur-[2px]"
                    />
                  )}

                  <span
                    aria-label={`${cal.footerDate} — የሰርጉ ቀን`}
                    className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#F9E8DA] text-[#2E221B] font-serif text-xs sm:text-sm font-bold flex items-center justify-center shadow-2xs"
                  >
                    <HandDrawnGoldCircle
                      key={cal.id}
                      prefersReducedMotion={prefersReducedMotion}
                    />
                    <span className="relative z-10">{day}</span>
                    {/* Romantic Heart Badge on the Wedding Date */}
                    <motion.span
                      aria-hidden="true"
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { scale: [1, 1.2, 1] }
                      }
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
                      }
                      className="absolute -top-1.5 -right-1.5 z-20 flex items-center justify-center w-4 h-4 rounded-full bg-white border border-[#DAA520]/60 shadow-2xs"
                    >
                      <Heart className="w-2.5 h-2.5 fill-[#DC2626] text-[#DC2626]" />
                    </motion.span>
                  </span>
                </div>
              );
            }

            return (
              <div
                key={`day-${day}`}
                className={`h-7 sm:h-8 flex items-center justify-center text-[11px] sm:text-xs tabular-nums ${idx % 7 === 0
                  ? "text-[#B8860B] font-medium"
                  : "text-[#59463B]"
                  }`}
              >
                {day}
              </div>
            );
          })}
        </div>

        {/* Selected Wedding Date Summary Footer */}
        <div className="mt-3 pt-2.5 border-t border-[#DAA520]/25 flex flex-wrap items-center justify-between gap-2 text-[10px]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#2E221B]">
            <Heart className="w-3.5 h-3.5 fill-[#DC2626] text-[#DC2626]" />
            <span>{cal.footerDate}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[#B8860B] font-medium">
            <Clock className="w-3 h-3 text-[#DAA520]" />
            <span>{weddingTime}</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function WeddingHourglass() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center text-center mb-3.5">
      {/* Ornate Golden Hourglass Crest */}
      <div className="relative flex items-center justify-center w-full max-w-[260px] mb-2">
        <span
          aria-hidden="true"
          className="flex-1 h-px bg-gradient-to-r from-transparent via-[#DAA520]/50 to-[#DAA520]"
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, -3, 0] }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
          }
          className="relative mx-2.5 w-14 h-14 rounded-full bg-gradient-to-b from-white to-[#F9E8DA] border border-[#DAA520]/65 shadow-[0_10px_24px_rgba(218,165,32,0.20)] flex items-center justify-center"
        >
          {/* Subtle Inner Champagne Ring */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 rounded-full border border-[#F2CE68]/60"
          />

          {/* Custom Animated Golden Hourglass SVG */}
          <svg
            viewBox="0 0 64 76"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-8 h-9 relative z-10"
          >
            {/* Top & Bottom Gold Pedestal Caps */}
            <rect x="14" y="6" width="36" height="4.5" rx="2" fill="#DAA520" />
            <rect x="17" y="10.5" width="30" height="2" rx="1" fill="#B8860B" />
            <rect x="14" y="65.5" width="36" height="4.5" rx="2" fill="#DAA520" />
            <rect x="17" y="63.5" width="30" height="2" rx="1" fill="#B8860B" />

            {/* Side Gold Pillars */}
            <line x1="18" y1="12.5" x2="18" y2="63.5" stroke="#DAA520" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="46" y1="12.5" x2="46" y2="63.5" stroke="#DAA520" strokeWidth="1.6" strokeLinecap="round" />

            {/* Hourglass Glass Bulbs */}
            <path
              d="M21 12.5H43C43 24 35.5 34.5 32 38C28.5 34.5 21 24 21 12.5Z"
              fill="#FDF6F0"
              stroke="#DAA520"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M32 38C35.5 41.5 43 52 43 63.5H21C21 52 28.5 41.5 32 38Z"
              fill="#FDF6F0"
              stroke="#DAA520"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Top Golden Sand (draining gently) */}
            <motion.path
              d="M23.5 19.5H40.5C39.2 26.8 34.8 33.2 32 36.2C29.2 33.2 24.8 26.8 23.5 19.5Z"
              fill="url(#hourglassSand)"
              style={{ transformOrigin: "32px 36px" }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scaleY: [1, 0.35, 1], opacity: [0.95, 0.7, 0.95] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }
            />

            {/* Falling Golden Sand Stream */}
            <motion.line
              x1="32"
              y1="38"
              x2="32"
              y2="58"
              stroke="#DAA520"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="2 3"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { strokeDashoffset: [0, -10] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 0.9, repeat: Infinity, ease: "linear" }
              }
            />

            {/* Bottom Golden Sand Mound (rising gently) */}
            <motion.path
              d="M23 62C24.5 55.5 28.5 51 32 49.5C35.5 51 39.5 55.5 41 62H23Z"
              fill="url(#hourglassSand)"
              style={{ transformOrigin: "32px 62px" }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scaleY: [0.45, 1, 0.45] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }
            />

            <defs>
              <linearGradient id="hourglassSand" x1="23" y1="19" x2="41" y2="62" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F2CE68" />
                <stop offset="0.55" stopColor="#DAA520" />
                <stop offset="1" stopColor="#C87654" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        <span
          aria-hidden="true"
          className="flex-1 h-px bg-gradient-to-l from-transparent via-[#DAA520]/50 to-[#DAA520]"
        />
      </div>

      <p className="inline-flex items-center gap-2 text-xs font-medium text-[#B8860B]">
        <span>በጉጉት የምንጠብቀው ቀን</span>
      </p>
      <p className="mt-1 text-xs sm:text-sm text-[#6D584B]">
        የሰርጋችን ቀን .....
      </p>
    </div>
  );
}

function TimeTile({ value, label, isSeconds = false, index = 0 }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={prefersReducedMotion ? undefined : { y: -5 }}
      transition={{
        duration: 0.5,
        delay: prefersReducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative rounded-xl overflow-hidden px-2.5 py-4 sm:px-3 sm:py-5 flex flex-col items-center justify-center transition-all duration-300 ${isSeconds
        ? "bg-gradient-to-b from-[#FDF6F0] to-[#F9E8DA] border border-[#DAA520]/70 shadow-[0_12px_28px_rgba(218,165,32,0.16)]"
        : "bg-gradient-to-b from-white to-[#FDF6F0] border border-[#DAA520]/45 shadow-[0_10px_24px_rgba(218,165,32,0.10)] hover:border-[#DAA520] hover:shadow-[0_14px_32px_rgba(218,165,32,0.16)]"
        }`}
    >
      {/* Subtle Inner Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 rounded-lg border border-[#F2CE68]/40"
      />

      {/* Luminous Goldenrod Top Bar */}
      <motion.div
        aria-hidden="true"
        animate={
          isSeconds && !prefersReducedMotion
            ? { opacity: [0.65, 1, 0.65] }
            : undefined
        }
        transition={
          isSeconds && !prefersReducedMotion
            ? { duration: 1, repeat: Infinity, ease: "easeInOut" }
            : undefined
        }
        className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#F2CE68] via-[#DAA520] to-[#B8860B]"
      />

      <div className="relative h-10 sm:h-12 flex items-center justify-center overflow-hidden">
        {prefersReducedMotion ? (
          <span
            className={`font-serif text-3xl sm:text-4xl font-semibold leading-none tabular-nums ${isSeconds ? "text-[#C87654]" : "text-[#2E221B]"
              }`}
          >
            {value}
          </span>
        ) : (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.96 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className={`font-serif text-3xl sm:text-4xl font-semibold leading-none tabular-nums ${isSeconds ? "text-[#C87654]" : "text-[#2E221B]"
                }`}
            >
              {value}
            </motion.span>
          </AnimatePresence>
        )}
      </div>

      {/* Gold Diamond Flourish */}
      <div className="my-2 flex items-center justify-center gap-1.5">
        <span className="w-4 h-px bg-gradient-to-r from-transparent to-[#DAA520]" />
        <span className="w-1 h-1 rotate-45 bg-[#DAA520]" />
        <span className="w-4 h-px bg-gradient-to-l from-transparent to-[#DAA520]" />
      </div>

      <span
        className={`text-[11px] sm:text-xs font-medium ${isSeconds ? "text-[#B8860B]" : "text-[#6D584B]"
          }`}
      >
        {label}
      </span>
    </motion.div>
  );
}

export default function Countdown() {
  const { wedding, meta } = weddingData;
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(wedding.isoDateTime)
  );

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(wedding.isoDateTime));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(wedding.isoDateTime));
    }, 1000);
    return () => clearInterval(timer);
  }, [wedding.isoDateTime]);

  const units = [
    { value: String(timeLeft.days), label: "ቀናት", isSeconds: false },
    {
      value: String(timeLeft.hours).padStart(2, "0"),
      label: "ሰዓታት",
      isSeconds: false,
    },
    {
      value: String(timeLeft.minutes).padStart(2, "0"),
      label: "ደቂቃ",
      isSeconds: false,
    },
    {
      value: String(timeLeft.seconds).padStart(2, "0"),
      label: "ሰከንድ",
      isSeconds: true,
    },
  ];

  return (
    <section
      id="countdown"
      aria-label="የሰርጉ ቆጠራ"
      className="relative overflow-hidden scroll-mt-16 py-12 sm:py-16 px-4 sm:px-8 bg-gradient-to-b from-[#FDF6F0] via-[#FBF0E4] to-[#FDF6F0] border-b border-[#DAA520]/35"
    >
      {/* Subtle Ambient Gold Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[340px] rounded-full bg-[radial-gradient(circle,rgba(218,165,32,0.12)_0%,transparent_70%)]"
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section Heading */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B8860B]">

            <span className="font-ethiopic">{meta.geezTitle}</span>
            <span aria-hidden="true">&middot;</span>
            <span>እስከ ሰርጉ ዕለት</span>
          </div>

          <h2 className="mt-1.5 font-serif text-2xl sm:text-4xl font-semibold text-[#2E221B]">
            ለታላቁ ቀን የቀሩት ጊዜያት
          </h2>
        </Reveal>

        {/* Left: Circled Calendar | Right: Hourglass + Live Countdown */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Column: Wedding Month Calendar with Hand-Drawn Gold Circled Date */}
          <Reveal delay={0.06} className="lg:col-span-5">
            <WeddingCalendarCard weddingTime={wedding.time} />
          </Reveal>

          {/* Right Column: Hourglass Top + Live Countdown Tiles + Keepsake Info Pill */}
          <div className="lg:col-span-7 flex flex-col justify-center items-center lg:items-stretch text-center">
            <Reveal delay={0.08}>
              <WeddingHourglass />
            </Reveal>

            {timeLeft.isPast ? (
              <div className="rounded-xl py-8 px-6 bg-white border border-[#DAA520]/55 shadow-[0_14px_36px_rgba(218,165,32,0.14)] w-full">
                <p className="font-serif italic text-xl sm:text-2xl font-semibold text-[#DAA520]">
                  {wedding.countdownCompletedMessage}
                </p>
              </div>
            ) : (
              <div
                role="timer"
                aria-live="off"
                className="w-full grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5"
              >
                {units.map((unit, idx) => (
                  <TimeTile
                    key={unit.label}
                    value={unit.value}
                    label={unit.label}
                    isSeconds={unit.isSeconds}
                    index={idx}
                  />
                ))}
              </div>
            )}

            {/* Rounded Keepsake Event Summary Banner */}

          </div>
        </div>
      </div>
    </section>
  );
}
