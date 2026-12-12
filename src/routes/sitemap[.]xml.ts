import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { POSTS } from "@/content/posts";
import { SITE_URL } from "@/lib/seo";

const BASE_URL = SITE_URL;

interface SitemapEntry {
  path: string;
  lastmod?: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const staticEntries: SitemapEntry[] = [
          { path: "/", lastmod: "2026-04-10", changefreq: "weekly", priority: "1.0" },
          { path: "/planos", lastmod: "2026-04-10", changefreq: "weekly", priority: "0.9" },
          { path: "/beneficios", lastmod: "2026-04-10", changefreq: "monthly", priority: "0.8" },
          { path: "/como-funciona", lastmod: "2026-04-10", changefreq: "monthly", priority: "0.8" },
          { path: "/teste", lastmod: "2026-04-10", changefreq: "weekly", priority: "0.9" },
          { path: "/faq", lastmod: "2026-04-10", changefreq: "monthly", priority: "0.7" },
          { path: "/blog", lastmod: "2026-04-10", changefreq: "weekly", priority: "0.8" },
          { path: "/contato", lastmod: "2026-04-10", changefreq: "monthly", priority: "0.6" },
          {
            path: "/politica-de-privacidade",
            lastmod: "2026-04-10",
            changefreq: "yearly",
            priority: "0.3",
          },
          { path: "/termos-de-uso", lastmod: "2026-04-10", changefreq: "yearly", priority: "0.3" },
        ];

        const postEntries: SitemapEntry[] = POSTS.map((p) => ({
          path: `/blog/${p.slug}`,
          lastmod: p.date,
          changefreq: "monthly",
          priority: "0.7",
        }));

        const entries = [...staticEntries, ...postEntries];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
