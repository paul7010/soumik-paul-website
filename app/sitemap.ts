import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://soumikpaul.in";
  const routes = ["", "/about", "/experience", "/leadership", "/projects", "/contact", "/resume"];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date("2026-12-23"),
    changeFrequency: route === "" ? "monthly" as const : "yearly" as const,
  }));
}
