import type { MetadataRoute } from "next";

const ROUTES = [
  "",
  "/voice-os",
  "/agents",
  "/developers",
  "/docs",
  "/pricing",
  "/research",
  "/about",
  "/contact",
  "/dashboard",
  "/login",
  "/signup",
  "/terms",
  "/privacy",
  "/security",
  "/status",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://deducia.com";
  const now = new Date();
  return ROUTES.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/dashboard" || route === "/docs" ? 0.9 : 0.75,
  }));
}
