import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { weddingData } from "../data/weddingData";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#FDF6F0]/95 backdrop-blur-md border-b border-[#DAA520]/45 shadow-[0_2px_18px_rgba(218,165,32,0.12)]"
          : "bg-[#FDF6F0]/80 backdrop-blur-sm border-b border-[#DAA520]/25"
      }`}
    >
      <nav
        aria-label="ዋና ማውጫ"
        className="max-w-7xl mx-auto px-4 sm:px-8 h-14 sm:h-16 flex items-center justify-between"
      >
        {/* D & B Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          aria-label="ወደ መግቢያ ይመለሱ"
          className="flex items-center group"
        >
          <img
            src="/images/logo.png"
            alt={`${weddingData.groom.name} እና ${weddingData.bride.name} ሎጎ`}
            className="h-11 sm:h-13 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Centered Navigation */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {weddingData.navigation.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-xs font-medium text-[#6D584B] hover:text-[#DAA520] transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Cultural Subtitle */}
        <div className="hidden md:flex items-center gap-2 text-xs text-[#6D584B]">
          <span className="font-ethiopic font-medium text-[#DAA520]">
            {weddingData.meta.geezTitle}
          </span>
          <span aria-hidden="true" className="text-[#DAA520]">&middot;</span>
          <span>{weddingData.meta.topRightTag}</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "ዝርዝር ዝጋ" : "ዝርዝር ክፈት"}
          className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[#2E221B] hover:bg-[#F5DEC9] transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-[#FDF6F0] border-b border-[#DAA520]/40"
          >
            <ul className="px-6 py-3 flex flex-col divide-y divide-[#DAA520]/20">
              {weddingData.navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="block py-3 text-sm text-[#2E221B] hover:text-[#DAA520]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
