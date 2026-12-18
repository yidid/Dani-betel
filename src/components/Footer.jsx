import React from "react";
import { weddingData } from "../data/weddingData";

export default function Footer() {
  const { groom, bride, wedding, meta } = weddingData;

  return (
    <footer className="bg-[#FDF6F0] border-t border-[#DAA520]/40 py-7 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center">
        <div className="flex items-center justify-center">
          <img
            src="/images/logo.png"
            alt={`${groom.name} እና ${bride.name} ሎጎ`}
            className="h-12 w-auto object-contain mix-blend-multiply"
          />
        </div>

        <p className="font-serif italic text-xl sm:text-2xl text-[#2E221B]">
          {groom.firstName}{" "}
          <span className="text-[#DAA520]">{weddingData.hero.conjunction}</span>{" "}
          {bride.firstName}
        </p>

        <p className="text-xs text-[#6D584B]">
          <span className="font-ethiopic mr-1.5 text-[#DAA520] font-medium">
            {meta.geezTitle}
          </span>
          &middot; {wedding.date}
        </p>
      </div>
    </footer>
  );
}

