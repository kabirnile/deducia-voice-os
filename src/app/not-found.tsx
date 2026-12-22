import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 flex pt-16">
        <GridSection
          theme="dark"
          className="flex-1 flex items-center"
          innerClassName="w-full py-24 text-center flex flex-col items-center"
        >
          <span className="eyebrow-mono">HTTP 404</span>
          <h1 className="display-mega mt-2">Signal Lost.</h1>
          <p className="body-lead max-w-[460px] mt-3">
            This route does not exist inside Deducia Infrastructure.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/" variant="primary-black" size="md">Return Home</ButtonLink>
            <ButtonLink href="https://app.deducia.com" external variant="secondary-white" size="md">Open app.deducia.com</ButtonLink>
          </div>
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
