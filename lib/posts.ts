import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import imageCatalogue from "./editorial-images.json";
import { categories, type Post } from "./posts-base";
export * from "./posts-base";

function readPost(file: string, original = false): Post {
  const { data, content } = matter.read(file);
  const slug = path.basename(file, ".md");
  const photo = imageCatalogue[slug as keyof typeof imageCatalogue];
  const draft = !original && data.status !== "published";
  if (!draft && !data.date) throw new Error(`Missing publication date in ${file}`);
  return {
    homeOrder: original ? 7 : data.homeOrder ?? 99,
    imageSource: photo?.source, imageLicense: photo?.license, imageLicenseUrl: photo?.licenseUrl,
    caption: photo?.caption, focalPoint: data.focalPoint || "50% 50%", imageWidth: photo?.width,
    slug, title: data.title, excerpt: data.excerpt,
    category: original ? "notice" : data.category,
    content: content.trim().split(/\r?\n\s*\r?\n/),
    author: data.author || "", date: data.date || "", draft,
    checkedAt: data.checkedAt, modified: data.modified, featured: Boolean(data.featured),
    image: photo?.image || data.image, alt: photo?.caption || data.alt,
    credit: photo?.creator || data.credit,
    sources: data.sources || [], corrections: data.corrections || [],
    kind: original ? "BlogPosting" : data.kind,
  };
}
const directory = path.join(process.cwd(), "content/posts");
const records = fs.readdirSync(directory).filter(name => name.endsWith(".md"))
  .map(name => readPost(path.join(directory, name)));
records.push(readPost(path.join(process.cwd(), "content/unnoticed/mangani-festival.md"), true));

// Review drafts locally with next dev. Every production export excludes them.
export const posts = records.filter(post => !post.draft || process.env.NODE_ENV === "development")
  .sort((a, b) => (b.date || b.checkedAt || "").localeCompare(a.date || a.checkedAt || ""));
export const getPostBySlug = (slug: string) => posts.find(post => post.slug === slug);
export const getPostsByCategory = (slug: string) => posts.filter(post => post.category === slug);
export const getCategoryBySlug = (slug: string) => categories.find(category => category.slug === slug);
