import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroVideoStage } from "@/components/home/HeroVideoStage";
import { InteractiveOrbStudio } from "@/components/home/InteractiveOrbStudio";
import { CinemaBentoShowcase } from "@/components/home/CinemaBentoShowcase";
import { DarkStageAndClosing } from "@/components/home/DarkStageAndClosing";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar overlayHero />
      <main className="flex-1">
        <HeroVideoStage />
        <InteractiveOrbStudio />
        <CinemaBentoShowcase />
        <DarkStageAndClosing />
      </main>
      <Footer />
    </div>
  );
}
