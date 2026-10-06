import type { MetadataRoute } from "next";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/values",
    "/program",
    "/strategy",
    "/team",
    "/regions",
    "/news",
    "/documents",
    "/join",
    "/contacts",
    "/privacy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "/news" ? "daily" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
