import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import imageLoader from "./imageLoader";

// Search and social previews always point to the public GitHub Pages site.
export const siteUrl = new URL("https://huangjunkai2023.github.io/personal_web/");

export function pageMetadata({
  path,
  title,
  description,
  image = "/projects/robomaster_infantry/1780125617792.jpg",
}: {
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const url = new URL(path, siteUrl).href;
  const preview = imageLoader({ src: image, width: 1200 });
  // The loader includes the project prefix on Pages and omits it in local builds.
  const imageUrl = new URL(preview.startsWith(siteUrl.pathname) ? preview : preview.slice(1), siteUrl);
  const images = [{ url: imageUrl.href, alt: title }];
  const pageTitle = path ? `${title} — ${siteConfig.name}` : title;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: pageTitle,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title: pageTitle, description, images },
  };
}
