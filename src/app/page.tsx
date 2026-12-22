import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { InteractivePlayground } from "@/components/home/InteractivePlayground";
import { EcosystemLogoWall } from "@/components/home/EcosystemLogoWall";
import { PlatformPillars } from "@/components/home/PlatformPillars";
import { VoiceOSDeepDive } from "@/components/home/VoiceOSDeepDive";
import { AgentsOrchestration } from "@/components/home/AgentsOrchestration";
import { DeveloperAPIStage } from "@/components/home/DeveloperAPIStage";
import { ModelTimeline } from "@/components/home/ModelTimeline";
import { IndustrySolutions } from "@/components/home/IndustrySolutions";
import { SafetyGovernance } from "@/components/home/SafetyGovernance";
import { ResearchJournal } from "@/components/home/ResearchJournal";
import { ClosingCTABanner } from "@/components/home/ClosingCTABanner";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <InteractivePlayground />
        <EcosystemLogoWall />
        <PlatformPillars />
        <VoiceOSDeepDive />
        <AgentsOrchestration />
        <DeveloperAPIStage />
        <ModelTimeline />
        <IndustrySolutions />
        <SafetyGovernance />
        <ResearchJournal />
        <ClosingCTABanner />
      </main>
      <Footer />
    </div>
  );
}
