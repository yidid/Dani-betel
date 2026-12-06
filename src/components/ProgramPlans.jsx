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
      className="scroll-mt-16 py-16 sm:py-24 px-4 sm:px-8 bg-[#F9F8F6] border-t border-[#DEDAD3]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#8D2B2B]">
            <EthiopianCrossIcon className="w-4 h-4 text-[#8D2B2B]" />
            <span>{programPlans.eyebrow}</span>
          </div>

          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#262523]">
            {programPlans.heading}
          </h2>

          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#6C6963]">
            {programPlans.subheading}
          </p>
        </Reveal>

        {/* Interactive Category Tabs + Quick Actions */}
        <Reveal delay={0.08} className="mt-9">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-[#DEDAD3] pb-5">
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
                    className={`relative px-4 py-2 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-[#4E4C47] bg-[#EFECE6] hover:bg-[#E5E0D7]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={prefersReducedMotion ? undefined : "programActiveTab"}
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#B87A70]"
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
                className="px-3.5 py-2 text-[11px] font-medium text-[#4E4C47] border border-[#DEDAD3] bg-white hover:bg-[#F2ECE6] rounded-full transition-colors cursor-pointer"
              >
                {allExpanded ? "ሁሉንም ዝጋ" : "ሁሉንም ክፈት"}
              </button>

              <button
                type="button"
                onClick={() => downloadCalendarInvite(wedding, groom, bride)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[11px] font-medium text-white bg-[#262523] hover:bg-[#141312] rounded-full transition-colors cursor-pointer"
              >
                <CalendarPlus className="w-3.5 h-3.5" />
                <span>በካላንደር አስቀምጥ</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Interactive Program Accordion List */}
        <div className="mt-7 space-y-3.5">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const isOpen = openIds.has(item.id);
              const mapUrl = item.hasMap ? getMapLink(item.mapType, wedding) : null;

              return (
                <motion.article
                  key={item.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className={`border transition-colors duration-200 ${
                    isOpen
                      ? "bg-white border-[#B99242]/60 shadow-[0_12px_32px_rgba(38,37,35,0.06)]"
                      : "bg-white/75 border-[#DEDAD3] hover:border-[#B87A70]/60"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 sm:px-7 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 min-w-0">
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="w-8 h-8 rounded-full bg-[#F4ECEA] text-[#8D2B2B] font-serif text-sm font-semibold flex items-center justify-center">
                          {item.step}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8D2B2B] bg-[#FAF8F5] border border-[#DEDAD3] px-2.5 py-1">
                          <Clock className="w-3 h-3" />
                          <span>{item.time}</span>
                        </span>
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#262523] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#6C6963] truncate">
                          {item.venue}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden md:inline-block text-[10px] font-medium px-2.5 py-1 bg-[#DCE2E8]/60 text-[#3B4450]">
                        {item.categoryLabel}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#6C6963] transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#8D2B2B]" : ""
                        }`}
                      />
                    </div>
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
                        <div className="px-5 pb-5 sm:px-7 sm:pb-6 pt-2 border-t border-[#DEDAD3]/70 bg-[#FAF8F5]/60">
                          <p className="text-xs sm:text-sm leading-relaxed text-[#4E4C47]">
                            {item.details}
                          </p>

                          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#DEDAD3]/60">
                            <div className="space-y-1 text-xs text-[#6C6963]">
                              <p className="flex items-center gap-1.5 text-[#262523]">
                                <MapPin className="w-3.5 h-3.5 text-[#B99242] shrink-0" />
                                <span>
                                  {item.venue} &middot; {item.address}
                                </span>
                              </p>
                              {item.note && (
                                <p className="flex items-center gap-1.5">
                                  <Sparkles className="w-3.5 h-3.5 text-[#B87A70] shrink-0" />
                                  <span>{item.note}</span>
                                </p>
                              )}
                            </div>

                            {mapUrl && (
                              <a
                                href={mapUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#8D2B2B] hover:bg-[#702020] text-white text-[11px] font-medium transition-colors shrink-0"
                              >
                                <MapPin className="w-3.5 h-3.5" />
                                <span>ካርታ ይመልከቱ</span>
                                <ExternalLink className="w-3 h-3 opacity-85" />
                              </a>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
