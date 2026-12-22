import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroVideoStage } from "@/components/home/HeroVideoStage";
import { SidewaysProductRail } from "@/components/home/SidewaysProductRail";
import { CinemaHub } from "@/components/home/CinemaHub";
import { EcosystemShowcase } from "@/components/home/EcosystemShowcase";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar overlayHero />
      <main className="flex-1">
        <HeroVideoStage />
        <SidewaysProductRail />
        <CinemaHub />
        <EcosystemShowcase />
      </main>
      <Footer />
    </div>
  );
}
