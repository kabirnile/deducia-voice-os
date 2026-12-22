import type { Metadata } from "next";
import { Mail, MapPin, Globe } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GridSection } from "@/components/layout/GridSystem";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { GlassImageGallery } from "@/components/ui/GlassImageGallery";
import { SUPPORT_PAGES_IMAGES } from "@/lib/mediaManifest";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Connect with Deducia for enterprise voice AI deployments, custom edge residency, partnerships, and architecture reviews.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1 pt-16">
        <GridSection theme="light">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="eyebrow-mono">Contact Deducia</span>
                <h1 className="display-section text-[#0c0a09] mt-3">
                  Let us architect your voice infrastructure together.
                </h1>
                <p className="body-base text-[#4e4e4e] mt-4">
                  Reach out for Enterprise Sovereign SLAs, SIP carrier tuning,
                  custom regional residency, or product partnerships.
                </p>
              </div>

              <div className="divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
                <div className="py-5 flex items-start gap-3.5">
                  <Mail className="w-4.5 h-4.5 text-[#0c0a09] mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="eyebrow-mono">Direct Inquiries</p>
                    <a
                      href="mailto:kabirnile@gmail.com"
                      className="block text-[15px] font-medium text-[#0c0a09] hover:underline mt-1"
                    >
                      kabirnile@gmail.com
                    </a>
                    <p className="text-[12.5px] text-[#777169] mt-0.5">
                      Routes sales, hello@deducia.com, and legal@deducia.com
                    </p>
                  </div>
                </div>
                <div className="py-5 flex items-start gap-3.5">
                  <MapPin className="w-4.5 h-4.5 text-[#0c0a09] mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="eyebrow-mono">Headquarters</p>
                    <p className="text-[15px] text-[#0c0a09] mt-1">
                      Aligarh, Uttar Pradesh · India
                    </p>
                  </div>
                </div>
                <div className="py-5 flex items-start gap-3.5">
                  <Globe className="w-4.5 h-4.5 text-[#0c0a09] mt-0.5 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="eyebrow-mono">Edge Support Coverage</p>
                    <p className="text-[15px] text-[#0c0a09] mt-1">
                      Global Remote · India, EU &amp; US Regions
                    </p>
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
          <GlassImageGallery
            items={SUPPORT_PAGES_IMAGES.slice(0, 6)}
            columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
          />
        </GridSection>
      </main>
      <Footer />
    </div>
  );
}
