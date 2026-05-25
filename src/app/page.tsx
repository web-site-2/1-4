"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import OpeningScene    from "@/components/OpeningScene";
import MainInvitation  from "@/components/MainInvitation";
import Countdown       from "@/components/Countdown";
import MusicButton     from "@/components/MusicButton";
import EventDetails    from "@/components/EventDetails";
import OurStory        from "@/components/OurStory";
import Gallery         from "@/components/Gallery";
import GuestWishes     from "@/components/GuestWishes";
import QRSection       from "@/components/QRSection";
import Footer          from "@/components/Footer";

/*
 * MAIN PAGE
 * Controls the flow:
 *   1. Opening scene shows first
 *   2. When user clicks "Open Invitation" → all sections reveal
 */
export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <main className="min-h-screen bg-cream">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <OpeningScene key="opening" onOpen={() => setIsOpen(true)} />
        ) : (
          <div key="invitation">
            <MusicButton />
            <MainInvitation />
            <Countdown />
            <EventDetails />
            <OurStory />
            <Gallery />
            <GuestWishes />
            <QRSection />
            <Footer />
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
