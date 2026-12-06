import React from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import InvitationCard from "./components/InvitationCard";
import ProgramPlans from "./components/ProgramPlans";
import Footer from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#262523]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#262523] focus:text-[#F9F8F6] focus:text-sm"
        >
          ወደ ዋናው ይዘት ይሂዱ
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero />
          <Countdown />
          <InvitationCard />
          <ProgramPlans />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
