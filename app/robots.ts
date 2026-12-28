import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://madinabball.vercel.app";

/**
 * robots.txt (generated).
 *
 * Public content is fully crawlable. Admin CMS, API routes, the live
 * scoreboard game UIs, and the internal operator tools (flyer/stat sheets)
 * are kept out of search — they're private or utility surfaces with no
 * standalone SEO value.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/game", "/flyer", "/statssheet", "/teamsheet"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
