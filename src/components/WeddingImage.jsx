import React, { useState, useEffect, useRef } from "react";
import { EthiopianCrossIcon } from "./Ornaments";

/**
 * Displays a local photograph cleanly, or renders an editorial warm-linen
 * placeholder (with optional handwritten script note) when missing.
 */
export default function WeddingImage({
  src,
  alt,
  placeholderLabel = "",
  scriptNote = "",
  className = "",
  imgClassName = "",
  objectPosition = "object-center",
  loading = "lazy",
  isBackground = false,
  showSefedCorner = false,
}) {
  const imgRef = useRef(null);
  const [status, setStatus] = useState(src ? "loading" : "missing");

  useEffect(() => {
    if (!src) {
      setStatus("missing");
      return;
    }
    const el = imgRef.current;
    if (el && el.complete) {
      setStatus(el.naturalWidth > 0 ? "loaded" : "missing");
    } else {
      setStatus("loading");
    }
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-[#F5DEC9] ${className}`}>
      {src && status !== "missing" && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setStatus("loaded")}
          onError={() => setStatus("missing")}
          className={`w-full h-full object-cover ${objectPosition} transition-opacity duration-500 ${
            status === "loaded" || isBackground ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      )}

      {status !== "loaded" && !isBackground && (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center select-none bg-[radial-gradient(circle_at_center,#FFFDF9_0%,#F9E8DA_68%,#F2D8C2_100%)] text-[#2E221B]"
          role="img"
          aria-label={alt || placeholderLabel || "የሰርግ ፎቶ"}
        >
          {/* Delicate Gold Inset Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 border border-[#DAA520]/30"
          />

          {showSefedCorner && (
            <img
              src="/images/sefed-bottom-right.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-2 w-28 sm:w-36 opacity-55 object-contain"
            />
          )}

          <div className="relative z-10 flex flex-col items-center max-w-[210px]">
            <div className="w-11 h-11 rounded-full bg-white/85 border border-[#DAA520]/55 shadow-[0_6px_16px_rgba(218,165,32,0.16)] flex items-center justify-center mb-3">
              <EthiopianCrossIcon className="w-5 h-5 text-[#DAA520]" />
            </div>

            {scriptNote ? (
              <p className="font-script text-2xl sm:text-3xl leading-tight text-[#2E221B]/80 whitespace-pre-line">
                {scriptNote}
              </p>
            ) : (
              placeholderLabel && (
                <>
                  <p className="font-serif text-sm sm:text-base font-medium text-[#7A5922] leading-snug">
                    {placeholderLabel}
                  </p>
                  <div className="mt-2.5 flex items-center justify-center gap-1.5 w-20">
                    <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#DAA520]/70" />
                    <span className="w-1 h-1 rotate-45 bg-[#DAA520]" />
                    <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#DAA520]/70" />
                  </div>
                </>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
