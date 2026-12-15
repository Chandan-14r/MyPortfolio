"use client";

import { useState, useEffect, ReactNode } from "react";
import { useApp } from "@/providers/AppProvider";
import { personas } from "@/lib/persona-config";
import { PersonaGate } from "@/components/gate/PersonaGate";
import { IntroSequence } from "@/components/gate/IntroSequence";
import { Nav } from "@/components/chrome/Nav";
import { Drawer } from "@/components/chrome/Drawer";
import { CommandPalette } from "@/components/chrome/CommandPalette";
import { Cursor } from "@/components/chrome/Cursor";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { About } from "@/components/sections/About";
import { Work } from "@/components/sections/Work";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";
import { Outro } from "@/components/sections/Outro";
import { DistortionCanvas } from "@/components/primitives/DistortionCanvas";

const sectionMap: Record<string, ReactNode> = {
  about: <About key="about" />,
  services: <Services key="services" />,
  skills: <Skills key="skills" />,
  work: <Work key="work" />,
  journey: <Journey key="journey" />,
  contact: <Contact key="contact" />,
};

export default function Home() {
  const [gatePassed, setGatePassed] = useState(true);
  const [introPassed, setIntroPassed] = useState(true);
  const { theme, reducedMotion, persona } = useApp();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const deepLinked = !!params.get("as");
    const passed = sessionStorage.getItem("gate-passed") === "true";

    if (deepLinked || passed || reducedMotion) {
      setGatePassed(true);
      if (deepLinked || reducedMotion) setIntroPassed(true);
    }
  }, [reducedMotion]);

  const orderedSections = personas[persona].sectionOrder.filter((id) => id !== "hero" && sectionMap[id]);

  return (
    <main className="relative min-h-screen overflow-x-hidden">
      <div className={theme === "cyber" ? "cyber-noise" : "hidden"} />

      {!gatePassed && <PersonaGate onComplete={() => setGatePassed(true)} />}

      {gatePassed && !introPassed && (
        <IntroSequence onComplete={() => setIntroPassed(true)} />
      )}

      {gatePassed && introPassed && (
        <>
          <ScrollProgress />
          <Cursor />
          <DistortionCanvas />
          <Nav />
          <Drawer />
          <CommandPalette />

          <div className="flex flex-col">
            <Hero />
            {orderedSections.map((id) => sectionMap[id])}
          </div>

          <Outro />
        </>
      )}
    </main>
  );
}
