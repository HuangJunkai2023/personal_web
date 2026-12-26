import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { siteUrl } from "@/lib/metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "about/", "projects/", "life/", "contact/", ...projects.map(p => `projects/${p.slug}/`)];
  return paths.map(path => ({ url: new URL(path, siteUrl).href }));
}
