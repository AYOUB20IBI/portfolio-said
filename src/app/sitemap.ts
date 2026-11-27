import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, priority: 1 },
    ...projects
      .filter((p) => !p.placeholder)
      .map((p) => ({ url: `${site.url}/projets/${p.slug}`, lastModified: now, priority: 0.8 })),
    { url: `${site.url}/mentions-legales`, lastModified: now, priority: 0.2 },
  ];
}
