import type { MetadataRoute } from "next";
import { articles } from "./content/articles";
import { articlesEn } from "./content/articles-en";
import { countries } from "./content/countries";
import { SITE_URL, withTrailingSlash } from "./site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/about", "/assessment", "/compare", "/services", "/audit", "/global-talent-check", "/spain-dnv-calculator", "/global-talent-criteria", "/profile-development", "/blog", "/contacts", "/legal", "/privacy", "/consent"];
  const updatedInDecember = new Set(["", "/about", "/services", "/audit", "/global-talent-criteria", "/blog"]);
  const staticModified = (path: string) => path === "/global-talent-check" ? "2026-12-26" : path === "/blog" || path === "/spain-dnv-calculator" ? "2026-12-25" : updatedInDecember.has(path) ? "2026-12-24" : "2026-08-27";
  const staticEntries = [
    ...staticPages.map((path) => ({ path, modified: staticModified(path) })),
    ...staticPages.map((path) => ({ path: path === "" ? "/en" : `/en${path}`, modified: staticModified(path) })),
  ];
  const countryEntries = [
    ...countries.map(({ slug }) => ({ path: `/countries/${slug}`, modified: "2026-08-19" })),
    ...countries.map(({ slug }) => ({ path: `/en/countries/${slug}`, modified: "2026-08-19" })),
  ];
  const articleEntries = [
    ...articles.map(({ slug, published, prepared, update }) => ({ path: `/blog/${slug}`, modified: update?.date ?? prepared ?? published })),
    ...articlesEn.map(({ slug, published, prepared, update }) => ({ path: `/en/blog/${slug}`, modified: update?.date ?? prepared ?? published })),
  ];

  return [...staticEntries, ...countryEntries, ...articleEntries].map(({ path, modified }) => ({
    url: `${SITE_URL}${withTrailingSlash(path || "/")}`,
    lastModified: new Date(modified),
    changeFrequency: path === "" || path === "/en" ? "weekly" : "monthly",
    priority: path === "" || path === "/en" ? 1 : /\/countries\//.test(path) ? 0.9 : 0.7,
  }));
}
