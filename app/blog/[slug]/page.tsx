import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { posts, origin, getPostBySlug, getPostsByCategory, getCategoryBySlug } from "@/lib/posts";
import { formatDate } from "@/lib/formatDate";
import StoryImage from "@/components/StoryImage";
import ShareButtons from "@/components/ShareButtons";
import ScrollProgress from "@/components/ScrollProgress";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return posts.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const canonical = "/blog/" + slug;
  const image = post.image.startsWith("/images/editorial/") ? post.image.replace(".webp", "-social.webp") : post.image;
  return {
    title: post.title, description: post.excerpt, alternates: { canonical },
    robots: post.draft ? { index: false, follow: false } : undefined,
    openGraph: { type: "article", title: post.title, description: post.excerpt, url: canonical,
      publishedTime: post.date || undefined, modifiedTime: post.modified,
      images: [{ url: image, alt: post.alt }] },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [image] },
  };
}

export default async function Article({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();
  const section = getCategoryBySlug(post.category)!;
  const related = getPostsByCategory(post.category).filter(other => other.slug !== slug);
  const publisher = { "@type": "Organization", name: "DIDYOUKNOW", url: origin, logo: origin + "/logo.png" };
  const schema = {
    "@context": "https://schema.org", "@type": post.kind, headline: post.title,
    description: post.excerpt, image: origin + post.image, articleSection: section.name,
    datePublished: post.date || undefined, dateModified: post.modified,
    author: post.author ? { "@type": "Organization", name: post.author, url: origin + "/about" } : undefined,
    publisher, mainEntityOfPage: origin + "/blog/" + slug,
  };
  return <article className="article-page mx-auto space-y-7">
    <ScrollProgress />
    {!post.draft && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />}
    <nav aria-label="Breadcrumb" className="text-sm"><Link href="/">Home</Link> / <Link href={`/category/${section.slug}`}>{section.name}</Link></nav>
    <h1 className="article-title">{post.title}</h1>
    <p className="text-xl text-theme-muted max-w-prose">{post.excerpt}</p>
    <div className="text-sm space-y-1">
      <p>{post.author ? "By " + post.author : "DIDYOUKNOW archive · original byline unrecorded"}</p>
      {post.draft ? <p>Editorial draft · awaiting human review</p> : <p>Published <time dateTime={post.date}>{formatDate(post.date)}</time></p>}
      {post.checkedAt && <p>Last checked <time dateTime={post.checkedAt}>{formatDate(post.checkedAt)}</time></p>}
      {post.modified && <p>Updated <time dateTime={post.modified}>{formatDate(post.modified)}</time></p>}
    </div>
    <figure><div className="relative aspect-[16/9]"><StoryImage post={post} lead sizes="(max-width: 920px) 100vw, 896px" /></div>
      <figcaption className="mt-2 text-sm text-theme-muted">{post.caption} <a href={post.imageSource}>{post.credit}</a>{post.imageLicense && <> &middot; <a href={post.imageLicenseUrl}>{post.imageLicense}</a> &middot; Cropped and resized</>}</figcaption></figure>
    <div className="story-copy">{post.content.map((block, i) => block.startsWith("## ")
      ? <h2 key={i}>{block.slice(3)}</h2> : <p key={i}>{block}</p>)}
      {post.sources.length > 0 && <section><h2>Sources</h2><ul>{post.sources.map(s => <li key={s.url}><a href={s.url}>{s.label}</a></li>)}</ul></section>}
      {post.corrections.map(c => <p key={c.date}><strong>Correction · {formatDate(c.date)}</strong> {c.text}</p>)}
      <Link href="/corrections-policy">Report a correction</Link>
      {related.length > 0 && <section><h2>More in {section.name}</h2>{related.map(p => <p key={p.slug}><Link href={"/blog/" + p.slug}>{p.title}</Link></p>)}</section>}
    </div>
    {!post.draft && <ShareButtons title={post.title} slug={post.slug} />}
  </article>;
}
