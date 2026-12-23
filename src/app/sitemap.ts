import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/bakery";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/fournil", "/douceurs", "/traiteur", "/boutique", "/mentions-legales"];
  const now = new Date();
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/mentions-legales" ? 0.3 : 0.8,
  }));
}
