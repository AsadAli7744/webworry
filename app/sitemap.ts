import type { MetadataRoute } from "next";
import { posts } from "@/data/blog";
import { costGuide } from "@/data/guides";
import { allServices } from "@/data/services";
import { absoluteUrl } from "@/data/site";

export const dynamic = "force-static";

const updated = new Date("2026-12-25");

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/services", priority: 0.9 },
  { path: "/pricing", priority: 0.9 },
  { path: "/blog", priority: 0.8 },
  { path: "/work", priority: 0.8 },
  { path: "/compare", priority: 0.7 },
  { path: "/about", priority: 0.6 },
  { path: "/contact", priority: 0.7 },
  { path: "/privacy", priority: 0.2 },
  { path: "/terms", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map(({ path, priority }) => ({
      url: absoluteUrl(path),
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...allServices.map(({ slug }) => ({
      url: absoluteUrl(`/services/${slug}`),
      lastModified: updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: absoluteUrl(`/guides/${costGuide.slug}`),
      lastModified: new Date(costGuide.updated),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
  ];
}
