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
    <div className={`relative overflow-hidden bg-[#E8E4DC] ${className}`}>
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
          className="absolute inset-0 flex flex-col items-center justify-center p-5 text-center select-none bg-gradient-to-br from-[#F3F0EA] via-[#EAE6DF] to-[#E2DDD4] text-[#262523]"
          role="img"
          aria-label={alt || placeholderLabel || "የሰርግ ፎቶ"}
        >
          {showSefedCorner && (
            <img
              src="/images/sefed-bottom-right.png"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-2 w-28 sm:w-36 opacity-55 object-contain"
            />
          )}

          <div className="relative z-10 flex flex-col items-center">
            <EthiopianCrossIcon className="w-6 h-6 text-[#8D2B2B]/70 mb-2" />
            {scriptNote ? (
              <p className="font-script text-2xl sm:text-3xl leading-tight text-[#262523]/75 whitespace-pre-line">
                {scriptNote}
              </p>
            ) : (
              placeholderLabel && (
                <p className="font-serif italic text-base sm:text-lg text-[#6C6963]">
                  {placeholderLabel}
                </p>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
}
