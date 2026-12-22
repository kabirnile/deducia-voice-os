import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 flex pt-16">
        <GridSection
          theme="light"
          className="flex-1 flex items-center"
          innerClassName="w-full py-24 text-center flex flex-col items-center"
        >
          <span className="eyebrow-mono">HTTP 404 · Route Not Found</span>
          <h1 className="display-mega text-[#0c0a09] mt-4">
            Signal dropped.
          </h1>
          <p className="body-lead text-[#4e4e4e] mt-4 max-w-[460px]">
            The page you requested does not exist or has moved within Deducia
            Voice OS.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/" variant="primary-black" size="md">
              Return Home
            </ButtonLink>
            <ButtonLink href="/docs" variant="secondary-white" size="md">
              Browse API Docs
            </ButtonLink>
          </div>
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
