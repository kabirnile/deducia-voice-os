import type { Metadata } from "next";
import { Mail, MapPin, Globe } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { SubpageVideoWall } from "@/components/ui/SubpageVideoWall";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { CONTACT_VIDEOS, CONTACT_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Contact",
  description: "Connect with Deducia, Inc. for enterprise infrastructure, partnerships, and product inquiries.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#000000] text-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="dark">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <span className="eyebrow-mono">Contact Deducia</span>
              <h1 className="display-mega">Let Us Build Together.</h1>
              <p className="body-lead">
                Reach out for enterprise SaaS, custom AI agents, DED Studio
                licensing, or partnerships.
              </p>
              <div className="divide-y divide-white/[0.12] border-y border-white/[0.12]">
                <div className="py-5 flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-white mt-1 shrink-0" />
                  <div>
                    <p className="eyebrow-mono">Direct Email</p>
                    <a href="mailto:kabirnile@gmail.com" className="text-[1.28rem] text-white hover:underline">
                      kabirnile@gmail.com
                    </a>
                  </div>
                </div>
                <div className="py-5 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-white mt-1 shrink-0" />
                  <div>
                    <p className="eyebrow-mono">Headquarters</p>
                    <p className="text-[1.28rem] text-white">Aligarh, Uttar Pradesh · India</p>
                  </div>
                </div>
                <div className="py-5 flex items-start gap-3.5">
                  <Globe className="w-5 h-5 text-white mt-1 shrink-0" />
                  <div>
                    <p className="eyebrow-mono">Availability</p>
                    <p className="text-[1.28rem] text-white">Global Remote · IN, EU &amp; US</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ContactFormClient />
            </div>
          </div>
        </GridSection>
        <GridSection theme="subtle">
          <SubpageVideoWall videos={CONTACT_VIDEOS} columns="grid-cols-1 md:grid-cols-2" aspectOverride="aspect-video" />
        </GridSection>
        <GridSection theme="light">
          <GlassImageGallery items={CONTACT_IMAGES} columns="grid-cols-2 sm:grid-cols-4 lg:grid-cols-5" />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
