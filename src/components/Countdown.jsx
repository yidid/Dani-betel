import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Calendar } from "lucide-react";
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

function TimeTile({ value, label, isSeconds = false }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative bg-white border border-[#DEDAD3] shadow-[0_14px_36px_rgba(38,37,35,0.05)] overflow-hidden px-3 py-6 sm:px-5 sm:py-8 flex flex-col items-center justify-center">
      {/* Subtle top terracotta-gold-crimson accent line */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-[#B87A70] via-[#B99242] to-[#8D2B2B]"
      />

      <div className="relative h-12 sm:h-16 flex items-center justify-center overflow-hidden">
        {prefersReducedMotion ? (
          <span
            className={`font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-none tabular-nums ${
              isSeconds ? "text-[#8D2B2B]" : "text-[#262523]"
            }`}
          >
            {value}
          </span>
        ) : (
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={value}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className={`font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-none tabular-nums ${
                isSeconds ? "text-[#8D2B2B]" : "text-[#262523]"
              }`}
            >
              {value}
            </motion.span>
          </AnimatePresence>
        )}
      </div>

      <span
        aria-hidden="true"
        className="my-3 block w-8 h-px bg-[#B99242]/50"
      />

      <span className="text-xs sm:text-sm font-medium text-[#6C6963]">
        {label}
      </span>
    </div>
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
      className="scroll-mt-16 py-16 sm:py-22 px-4 sm:px-8 bg-[#F9F8F6] border-y border-[#DEDAD3]"
    >
      <div className="max-w-4xl mx-auto text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8D2B2B]">
            <EthiopianCrossIcon className="w-4 h-4 text-[#8D2B2B]" />
            <span className="font-ethiopic">{meta.geezTitle}</span>
            <span aria-hidden="true">&middot;</span>
            <span>እስከ ሰርጉ ዕለት</span>
          </div>

          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#262523]">
            ለታላቁ ቀን የቀሩት ጊዜያት
          </h2>

          {timeLeft.isPast ? (
            <div className="mt-8 py-8 px-6 bg-white border border-[#DEDAD3] shadow-xs max-w-xl mx-auto">
              <p className="font-serif italic text-2xl sm:text-3xl font-semibold text-[#8D2B2B]">
                {wedding.countdownCompletedMessage}
              </p>
            </div>
          ) : (
            <div
              role="timer"
              aria-live="off"
              className="mt-9 sm:mt-11 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-5 max-w-3xl mx-auto"
            >
              {units.map((unit) => (
                <TimeTile
                  key={unit.label}
                  value={unit.value}
                  label={unit.label}
                  isSeconds={unit.isSeconds}
                />
              ))}
            </div>
          )}

          <div className="mt-8 inline-flex items-center gap-2 px-5 py-2 bg-white border border-[#DEDAD3] text-xs text-[#4E4C47] shadow-2xs">
            <Calendar className="w-3.5 h-3.5 text-[#B87A70]" />
            <span>
              {wedding.displayDate} &middot; {wedding.time}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
