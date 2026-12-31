import type { MetadataRoute } from "next";
import { articles } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

const pages: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/agents", priority: 0.9, changeFrequency: "monthly" },
  { path: "/agents/linkedin", priority: 0.8, changeFrequency: "monthly" },
  { path: "/agents/instagram", priority: 0.8, changeFrequency: "monthly" },
  { path: "/agents/leads", priority: 0.8, changeFrequency: "monthly" },
  { path: "/agents/support", priority: 0.8, changeFrequency: "monthly" },
  { path: "/agents/voice", priority: 0.8, changeFrequency: "monthly" },
  { path: "/solutions", priority: 0.8, changeFrequency: "monthly" },
  { path: "/work", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
  { path: "/about", priority: 0.6, changeFrequency: "monthly" },
  { path: "/updates", priority: 0.6, changeFrequency: "daily" },
  { path: "/trust", priority: 0.4, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.2, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...pages.map((p) => ({
      url: `${SITE_URL}${p.path === "/" ? "" : p.path}`,
      lastModified: now,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...articles.map((a) => ({
      url: `${SITE_URL}/updates/${a.slug}`,
      lastModified: a.addedOn ? new Date(a.addedOn) : now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
