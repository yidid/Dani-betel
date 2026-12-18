import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Lock, Send } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { EthiopianCrossIcon } from "./Ornaments";
import Reveal from "./Reveal";

export default function GuestComments() {
  const { comments: config, groom, bride } = weddingData;

  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedComment = comment.trim();

    if (!trimmedName || !trimmedComment) {
      setErrorMsg("እባክዎ ስምዎን እና መልካም ምኞትዎን አስተያየቶን ይሙሉ።");
      return;
    }

    setErrorMsg("");
    setSubmitting(true);

    try {
      const body = new URLSearchParams({
        "form-name": "wedding-wishes",
        name: trimmedName,
        comment: trimmedComment,
      }).toString();

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });

      if (!res.ok && import.meta.env.PROD) {
        throw new Error("Form submission failed");
      }

      setName("");
      setComment("");
      setSubmittedNotice(true);
    } catch {
      setErrorMsg("መልእክቱን መላክ አልተቻለም። እባክዎ ቆይተው እንደገና ይሞክሩ።");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="comments"
      aria-label="የግል መልካም ምኞት"
      className="scroll-mt-16 py-16 sm:py-22 px-4 sm:px-8 bg-[#F9E8DA] border-t border-[#DAA520]/35"
    >
      <div className="max-w-2xl mx-auto">
        <Reveal className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B8860B]">

            <span>{config.eyebrow}</span>
          </div>

          <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-semibold text-[#2E221B]">
            {config.heading}
          </h2>



          <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#6D584B]">
            {config.subheading}
          </p>
        </Reveal>

        {/* Private Netlify Form Only — submissions stay hidden in Netlify Forms */}
        <Reveal delay={0.08} className="mt-9">
          <form
            name="wedding-wishes"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-2xl bg-white border border-[#DAA520]/55 p-6 sm:p-9 shadow-[0_18px_48px_rgba(218,165,32,0.14)] space-y-5"
          >
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#F2CE68] via-[#DAA520] to-[#B8860B]"
            />
            <input type="hidden" name="form-name" value="wedding-wishes" />
            <p className="hidden">
              <label>
                Do not fill this out: <input name="bot-field" />
              </label>
            </p>

            <div>
              <label
                htmlFor="guest-name"
                className="block text-xs font-medium text-[#2E221B] mb-1.5"
              >
                {config.nameLabel}
              </label>
              <input
                id="guest-name"
                name="name"
                type="text"
                required
                maxLength={80}
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (submittedNotice) setSubmittedNotice(false);
                }}
                placeholder={config.namePlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FDF6F0] border border-[#DAA520]/40 text-[#2E221B] placeholder:text-[#6D584B]/65 focus:border-[#DAA520] focus:ring-1 focus:ring-[#DAA520]/30 focus:bg-white focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="guest-comment"
                className="block text-xs font-medium text-[#2E221B] mb-1.5"
              >
                {config.commentLabel}
              </label>
              <textarea
                id="guest-comment"
                name="comment"
                required
                rows={4}
                maxLength={600}
                value={comment}
                onChange={(e) => {
                  setComment(e.target.value);
                  if (submittedNotice) setSubmittedNotice(false);
                }}
                placeholder={config.commentPlaceholder}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FDF6F0] border border-[#DAA520]/40 text-[#2E221B] placeholder:text-[#6D584B]/65 focus:border-[#DAA520] focus:ring-1 focus:ring-[#DAA520]/30 focus:bg-white focus:outline-none transition-colors resize-y"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs text-[#AE5F3F]">
                {errorMsg}
              </p>
            )}

            <AnimatePresence>
              {submittedNotice && (
                <motion.p
                  role="status"
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-xs sm:text-sm text-[#2E5E3E] bg-[#EEF5F0] border border-[#C6DEC9] px-4 py-3 text-center"
                >
                  {config.successMessage}
                </motion.p>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={submitting}
              whileHover={prefersReducedMotion ? undefined : { y: -1 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#C87654] to-[#DAA520] hover:from-[#AE5F3F] hover:to-[#B8860B] border border-[#F2CE68]/60 shadow-[0_8px_20px_rgba(218,165,32,0.24)] disabled:opacity-60 text-white text-xs font-medium transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{submitting ? "በመላክ ላይ..." : config.submitLabel}</span>
            </motion.button>

            <p className="pt-3 border-t border-[#E8D6C5]/80 flex items-center justify-center gap-1.5 text-[11px] text-[#6D584B] text-center">
              <Lock className="w-3 h-3 text-[#DAA520] shrink-0" />
              <span>{config.privacyNote}</span>
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
