import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://madinabball.vercel.app";

/**
 * Sitemap (generated) for all public content routes.
 *
 * Admin/API/game and the internal operator tools are intentionally excluded
 * (see robots.ts). Priorities and change frequencies reflect how central and
 * how often-updated each page is.
 */
type Entry = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

const ROUTES: Entry[] = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/about", priority: 0.9, changeFrequency: "monthly" },
  { path: "/court", priority: 0.9, changeFrequency: "monthly" },
  { path: "/journey", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teams", priority: 0.8, changeFrequency: "weekly" },
  { path: "/team", priority: 0.7, changeFrequency: "monthly" },
  { path: "/training", priority: 0.8, changeFrequency: "monthly" },
  { path: "/kids", priority: 0.8, changeFrequency: "monthly" },
  { path: "/register", priority: 0.9, changeFrequency: "monthly" },
  { path: "/book", priority: 0.8, changeFrequency: "monthly" },
  { path: "/media", priority: 0.7, changeFrequency: "weekly" },
  { path: "/partners", priority: 0.6, changeFrequency: "monthly" },
  { path: "/transparency", priority: 0.7, changeFrequency: "monthly" },
  { path: "/support", priority: 0.7, changeFrequency: "monthly" },
  { path: "/join", priority: 0.7, changeFrequency: "monthly" },
  { path: "/contact", priority: 0.6, changeFrequency: "yearly" },
  { path: "/play", priority: 0.4, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
