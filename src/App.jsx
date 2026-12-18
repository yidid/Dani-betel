import React from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Countdown from "./components/Countdown";
import InvitationCard from "./components/InvitationCard";
import ProgramPlans from "./components/ProgramPlans";
import Gallery from "./components/Gallery";
import GuestComments from "./components/GuestComments";
import Footer from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FDF6F0] text-[#2E221B]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#2E221B] focus:text-[#FDF6F0] focus:text-sm"
        >
          ወደ ዋናው ይዘት ይሂዱ
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Hero />
          <Countdown />
          <InvitationCard />
          <ProgramPlans />
          <Gallery />
          <GuestComments />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
