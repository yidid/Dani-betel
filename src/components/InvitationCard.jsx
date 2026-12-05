import React, { useState } from "react";
import {
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  Sparkles,
  Phone,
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
  const directMapUrl = getGoogleMapsUrl(mapUrl, venue, address);
  const embedUrl = getGoogleMapsEmbedUrl(venue, address);

  return (
    <div className="bg-[#FAF8F5]/90 border border-[#DEDAD3] p-5 sm:p-6 text-center flex flex-col justify-between">
      <div>
        <p className="text-[11px] font-medium text-[#8D2B2B]">{badge}</p>
        <h3 className="mt-1 font-serif text-xl sm:text-2xl font-semibold text-[#262523]">
          {title}
        </h3>

        <span
          aria-hidden="true"
          className="my-3 block w-8 h-px bg-[#B99242]/60 mx-auto"
        />

        <div className="space-y-2.5 text-xs sm:text-sm text-[#4E4C47]">
          <p className="inline-flex items-center justify-center gap-1.5 font-medium text-[#262523]">
            <Clock className="w-3.5 h-3.5 text-[#8D2B2B]" />
            <span>{time}</span>
          </p>

          {programNote && (
            <p className="text-xs text-[#6C6963]">{programNote}</p>
          )}

          <div className="pt-1">
            <p className="font-serif text-lg font-medium text-[#262523]">
              {venue}
            </p>
            <p className="mt-0.5 text-xs text-[#6C6963] flex items-center justify-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#B99242] shrink-0" />
              <span>{address}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Location Map Controls */}
      <div className="mt-5 pt-4 border-t border-[#DEDAD3]/80 flex flex-col items-center gap-2.5">
        {directMapUrl ? (
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={directMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#8D2B2B] hover:bg-[#702020] text-white text-[11px] font-medium transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>በ Google Maps ይክፈቱ</span>
              <ExternalLink className="w-3 h-3 opacity-85" />
            </a>

            {embedUrl && (
              <button
                type="button"
                onClick={() => setShowMapPreview((prev) => !prev)}
                aria-expanded={showMapPreview}
                className="inline-flex items-center gap-1 px-3.5 py-2 border border-[#DEDAD3] bg-white hover:bg-[#F2ECE6] text-[#262523] text-[11px] font-medium transition-colors"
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
            <span className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#EFECE6] text-[#6C6963] border border-[#DEDAD3] text-[11px]">
              <MapPin className="w-3.5 h-3.5 text-[#8D2B2B]" />
              <span>የቦታው ካርታ (Google Maps)</span>
            </span>
            <p className="text-[11px] text-[#6C6963] italic">
              አድራሻው በ weddingData.js ሲሞላ ካርታው ይከፈታል
            </p>
          </div>
        )}

        {showMapPreview && embedUrl && (
          <div className="w-full mt-2 border border-[#DEDAD3] overflow-hidden bg-[#ECE9E2]">
            <iframe
              title={`${title} ካርታ`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-44 border-0"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function InvitationCard() {
  const { groom, bride, wedding, invitationCard } = weddingData;

  return (
    <section
      id="invitation"
      className="scroll-mt-16 py-14 sm:py-20 px-4 sm:px-8 bg-[#F4F1EC]"
    >
      <div className="max-w-3xl mx-auto">
        <Reveal>
          {/* White Invitation Card Framed with Uploaded Ethiopian Sefed Template */}
          <article className="relative bg-white border border-[#DEDAD3] shadow-[0_24px_64px_rgba(38,37,35,0.1)] overflow-hidden">
            {/* Top-Left Sefed & Crimson Leaves */}
            <img
              src="/images/invitation-top-left.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute top-0 left-0 w-44 sm:w-64 md:w-72 object-contain"
            />

            {/* Bottom-Right Sefed & Crimson Leaves */}
            <img
              src="/images/invitation-bottom-right.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none select-none absolute bottom-0 right-0 w-48 sm:w-72 md:w-80 object-contain"
            />

            {/* Subtle Inner Gold-Hairline Border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#B99242]/30"
            />

            {/* Main Invitation Content (padded safely away from corner baskets) */}
            <div className="relative z-10 pt-10 pb-40 sm:pt-4 sm:pb-30 md:pt-6 md:pb-30 px-5 sm:px-12 md:px-14 text-center">


              {/* Groom & Bride Names (Groom First) */}
              <div className="my-7 sm:my-8 space-y-1.5">
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#262523] break-words">
                  {groom.name}
                </h2>
                <p className="font-serif italic text-xl text-[#8D2B2B]">እና</p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#262523] break-words">
                  {bride.name}
                </h2>
              </div>

              {/* Wedding Date Highlight */}
              <div className="inline-flex items-center gap-2 px-5 py-2 bg-[#FAF8F5] border border-[#B99242]/45 text-xs sm:text-sm font-medium text-[#262523]">
                <Calendar className="w-4 h-4 text-[#8D2B2B]" />
                <span>{wedding.displayDate}</span>
              </div>

              {/* Church Program & Reception Details with Maps */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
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
                  title="የምሳ  ግብዣ"
                  time={wedding.receptionTime}
                  programNote="ከሥርዓተ ቁርባኑ በኋላ በአዳራሹ እንገናኛለን"
                  venue={wedding.receptionVenue}
                  address={wedding.receptionAddress}
                  mapUrl={wedding.receptionMapUrl}
                />
              </div>

              {/* Additional Details: Dress Code, Mels, Contact */}

              <p className="mt-7 font-serif italic text-lg sm:text-xl text-[#8D2B2B]">
                «{invitationCard.closingBlessing}»
              </p>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
