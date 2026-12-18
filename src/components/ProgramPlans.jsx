import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Clock,
  MapPin,
  ChevronDown,
  ExternalLink,
  CalendarPlus,
  Sparkles,
} from "lucide-react";
import { weddingData } from "../data/weddingData";
import { EthiopianCrossIcon } from "./Ornaments";
import Reveal from "./Reveal";

function getMapLink(mapType, wedding) {
  if (mapType === "church") {
    if (wedding.churchMapUrl) return wedding.churchMapUrl;
    const query = [wedding.church, wedding.churchAddress]
      .filter(Boolean)
      .join(", ");
    return query
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
      : null;
  }
  if (mapType === "reception") {
    if (wedding.receptionMapUrl) return wedding.receptionMapUrl;
    const query = [wedding.receptionVenue, wedding.receptionAddress]
      .filter(Boolean)
      .join(", ");
    return query
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
      : null;
  }
  return null;
}

function downloadCalendarInvite(wedding, groom, bride) {
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Ethiopian Orthodox Wedding//Amharic Invitation//AM",
    "BEGIN:VEVENT",
    "UID:daniel-bethel-wedding-2027@wedding-invite",
    "DTSTART:20270117T053000Z",
    "DTEND:20270117T140000Z",
    `SUMMARY:${groom.name} እና ${bride.name} — ቅዱስ ጋብቻ (ምሥጢረ ተክሊል)`,
    `LOCATION:${wedding.church}, ${wedding.churchAddress}`,
    `DESCRIPTION:ሥርዓተ ተክሊል በ${wedding.church} (${wedding.time})። ግብዣ በ${wedding.receptionVenue} (${wedding.receptionTime})።`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "daniel-bethel-wedding.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function ProgramPlans() {
  const { programPlans, wedding, groom, bride } = weddingData;
  const [activeCategory, setActiveCategory] = useState("all");
  const [openIds, setOpenIds] = useState(() => new Set());
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    activeCategory === "all"
      ? programPlans.items
      : programPlans.items.filter((item) => item.category === activeCategory);

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const allExpanded =
    filteredItems.length > 0 &&
    filteredItems.every((item) => openIds.has(item.id));

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds(new Set());
    } else {
      setOpenIds(new Set(filteredItems.map((item) => item.id)));
    }
  };

  return (
    <section
      id="program"
      className="scroll-mt-16 py-16 sm:py-24 px-4 sm:px-8 bg-[#FDF6F0] border-t border-[#DAA520]/35"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B8860B]">
            <EthiopianCrossIcon className="w-4 h-4 text-[#DAA520]" />
            <span>{programPlans.eyebrow}</span>
          </div>

          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#2E221B]">
            {programPlans.heading}
          </h2>

          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#6D584B]">
            {programPlans.subheading}
          </p>
        </Reveal>

        {/* Interactive Category Tabs + Quick Actions */}
        <Reveal delay={0.08} className="mt-9">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-[#DAA520]/35 pb-5">
            <div
              role="tablist"
              aria-label="የፕሮግራም ክፍሎች"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {programPlans.categories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative px-4 py-2 text-xs font-medium rounded-full transition-colors cursor-pointer ${isActive
                        ? "text-white"
                        : "text-[#59463B] bg-[#F9E8DA] border border-[#DAA520]/35 hover:bg-[#F3DEC9]"
                      }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : "programActiveTab"}
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C87654] to-[#DAA520] border border-[#F2CE68]/60 shadow-2xs"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleAll}
                className="px-3.5 py-2 text-[11px] font-medium text-[#59463B] border border-[#DAA520]/45 bg-white hover:bg-[#F9E8DA] rounded-full transition-colors cursor-pointer"
              >
                {allExpanded ? "ሁሉንም ዝጋ" : "ሁሉንም ክፈት"}
              </button>

              <button
                type="button"
                onClick={() => downloadCalendarInvite(wedding, groom, bride)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-medium text-white bg-gradient-to-r from-[#DAA520] to-[#B8860B] hover:from-[#B8860B] hover:to-[#9B7006] border border-[#F2CE68]/60 rounded-full shadow-2xs transition-all cursor-pointer"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                <span>በካላንደር አስቀምጥ</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Interactive Wedding Day Timeline */}
        <div className="relative mt-10 sm:mt-12">
          {/* Vertical Golden Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-5 md:left-1/2 md:-translate-x-1/2 w-[2px] bg-gradient-to-b from-[#F2CE68]/30 via-[#DAA520] to-[#F2CE68]/30"
          />

          <div className="space-y-6 md:space-y-8">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item, idx) => {
                const isOpen = openIds.has(item.id);
                const isLeft = idx % 2 === 0;
                const mapUrl = item.hasMap
                  ? getMapLink(item.mapType, wedding)
                  : null;

                return (
                  <motion.div
                    key={item.id}
                    layout={!prefersReducedMotion}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 16 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -10 }
                    }
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.4,
                      delay: prefersReducedMotion ? 0 : idx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative flex items-start md:items-center"
                  >
                    {/* Timeline Node Medallion on Spine */}
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-label={`${item.title} — ደረጃ ${item.step}`}
                      className={`absolute left-5 md:left-1/2 -translate-x-1/2 top-5 md:top-1/2 md:-translate-y-1/2 z-20 w-10 h-10 rounded-full font-serif text-sm font-bold flex items-center justify-center border-2 transition-all duration-300 cursor-pointer ${isOpen
                          ? "bg-gradient-to-br from-[#C87654] to-[#DAA520] border-[#F2CE68] text-white shadow-[0_0_0_4px_rgba(218,165,32,0.22)] scale-105"
                          : "bg-gradient-to-br from-white to-[#FDF6F0] border-[#DAA520] text-[#B8860B] shadow-[0_4px_14px_rgba(218,165,32,0.18)] hover:scale-105"
                        }`}
                    >
                      {item.step}
                    </button>

                    {/* Desktop 2-Column Alternating Grid */}
                    <div className="w-full grid grid-cols-1 md:grid-cols-2 items-center gap-4 md:gap-0 pl-14 md:pl-0">
                      {/* Opposite Side Time & Category Milestone (Desktop Only) */}
                      <div
                        className={`hidden md:flex flex-col justify-center ${isLeft
                            ? "md:order-2 md:pl-12 items-start text-left"
                            : "md:order-1 md:pr-12 items-end text-right"
                          }`}
                      >
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8860B] bg-white border border-[#DAA520]/50 px-3.5 py-1.5 rounded-full shadow-[0_6px_18px_rgba(218,165,32,0.10)]">
                          <Clock className="w-3.5 h-3.5 text-[#DAA520]" />
                          <span>{item.time}</span>
                        </span>
                        <span className="mt-2 text-[11px] font-medium text-[#6D584B]">
                          {item.categoryLabel}
                        </span>
                      </div>

                      {/* Timeline Event Card */}
                      <div
                        className={`relative ${isLeft
                            ? "md:order-1 md:pr-12"
                            : "md:order-2 md:pl-12"
                          }`}
                      >
                        {/* Horizontal Gold Connector Stem (Desktop) */}
                        <span
                          aria-hidden="true"
                          className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-7 h-px bg-[#DAA520]/65 ${isLeft ? "right-5" : "left-5"
                            }`}
                        />

                        <motion.article
                          whileHover={
                            prefersReducedMotion ? undefined : { y: -2 }
                          }
                          transition={{ duration: 0.2 }}
                          className={`rounded-2xl border overflow-hidden transition-all duration-200 ${isOpen
                              ? "bg-white border-[#DAA520] shadow-[0_16px_40px_rgba(218,165,32,0.16)]"
                              : "bg-white/90 border-[#DAA520]/40 shadow-[0_10px_28px_rgba(218,165,32,0.08)] hover:border-[#DAA520]/80"
                            }`}
                        >
                          {/* Subtle Top Accent Line on Open */}
                          <div
                            aria-hidden="true"
                            className={`h-[2.5px] w-full bg-gradient-to-r from-[#F2CE68] via-[#DAA520] to-[#B8860B] transition-opacity duration-200 ${isOpen ? "opacity-100" : "opacity-40"
                              }`}
                          />

                          <button
                            type="button"
                            onClick={() => toggleItem(item.id)}
                            aria-expanded={isOpen}
                            className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3 text-left cursor-pointer"
                          >
                            <div className="min-w-0 space-y-1">
                              {/* Mobile Time & Category Badges */}
                              <div className="flex flex-wrap items-center gap-2 md:hidden">
                                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#B8860B] bg-[#FDF6F0] border border-[#DAA520]/45 px-2.5 py-0.5 rounded-full">
                                  <Clock className="w-3 h-3 text-[#DAA520]" />
                                  <span>{item.time}</span>
                                </span>
                                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#F9E8DA] text-[#9B7006] border border-[#DAA520]/30">
                                  {item.categoryLabel}
                                </span>
                              </div>

                              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#2E221B] leading-snug">
                                {item.title}
                              </h3>
                              <p className="text-xs text-[#6D584B] flex items-center gap-1.5">
                                <MapPin className="w-3 h-3 text-[#DAA520] shrink-0" />
                                <span className="truncate">{item.venue}</span>
                              </p>
                            </div>

                            <ChevronDown
                              className={`w-5 h-5 text-[#6D584B] shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-[#C87654]" : ""
                                }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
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
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-3 border-t border-[#E8D6C5]/75 bg-[#FDF6F0]/75">
                                  <p className="text-xs sm:text-sm leading-relaxed text-[#59463B]">
                                    {item.details}
                                  </p>

                                  <div className="mt-4 flex flex-col gap-3 pt-3 border-t border-[#E8D6C5]/70">
                                    <div className="space-y-1 text-xs text-[#6D584B]">

                                    </div>

                                    {mapUrl && (
                                      <div>
                                        <a
                                          href={mapUrl}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#C87654] to-[#DAA520] hover:from-[#AE5F3F] hover:to-[#B8860B] border border-[#F2CE68]/60 text-white text-[11px] font-medium transition-all"
                                        >
                                          <MapPin className="w-3.5 h-3.5" />
                                          <span>ካርታ ይመልከቱ</span>
                                          <ExternalLink className="w-3 h-3 opacity-85" />
                                        </a>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </motion.article>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
