import { posts, origin } from "@/lib/posts";
export const dynamic = "force-static";
function escapeXml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
export function GET() {
  const items = posts.filter(p => !p.draft).map(p => {
    const url = origin + "/blog/" + p.slug;
    return `<item><title>${escapeXml(p.title)}</title><description>${escapeXml(p.excerpt)}</description><link>${url}</link><guid>${url}</guid>${p.date.includes("T") ? "<pubDate>" + new Date(p.date).toUTCString() + "</pubDate>" : ""}</item>`;
  });
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>DIDYOUKNOW</title><link>${origin}/</link><description>Latest published stories</description>${items.join("")}</channel></rss>`, { headers: { "Content-Type": "application/rss+xml" } });
}
