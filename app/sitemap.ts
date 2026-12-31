import type { MetadataRoute } from "next";
import { posts, categories, origin } from "@/lib/posts";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/contact", "/editorial-policy", "/corrections-policy", "/privacy-policy", "/cookie-policy", "/terms", "/disclaimer", ...categories.map(c => "/category/" + c.slug)];
  return [...paths.map(path => ({ url: origin + path })), ...posts.filter(p => !p.draft).map(p => ({
    url: origin + "/blog/" + p.slug, lastModified: p.modified || p.date,
  }))];
}
