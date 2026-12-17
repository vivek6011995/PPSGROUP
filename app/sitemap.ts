import type { MetadataRoute } from "next";
import { categoryListingPages } from "./category-listing-data";
import { blogArticles } from "./strings";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.SITE_URL || "https://ppsgroupofrealty.com";
  const now = new Date();

  const staticPages = [
    "",
    "/about-us",
    "/property",
    "/services",
    "/gallery",
    "/contact-us",
    "/blog",
  ];

  const categoryPages = Object.keys(categoryListingPages).map(
    (slug) => `/${slug}`,
  );
  const articlePages = blogArticles.map((article) => `/blog/${article.slug}`);

  return [...staticPages, ...categoryPages, ...articlePages].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/blog") ? 0.7 : 0.8,
  }));
}
