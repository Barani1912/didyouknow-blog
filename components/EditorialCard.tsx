import Link from "next/link";
import { categories, type Post } from "@/lib/posts-base";
import { formatDate } from "@/lib/formatDate";
import StoryImage from "./StoryImage";

export default function EditorialCard({ post, variant = "card" }: {
  post: Post; variant?: "lead" | "compact" | "card" | "feature";
}) {
  const category = categories.find(c => c.slug === post.category)!;
  return <article className={`editorial-card editorial-${variant}`}>
    <Link href={"/blog/" + post.slug} className="editorial-picture" tabIndex={-1} aria-hidden="true">
      <StoryImage post={post} lead={variant === "lead"} sizes={variant === "compact" ? "112px" : "(max-width: 767px) 100vw, (max-width: 1023px) 70vw, 65vw"} />
    </Link>
    <div className="editorial-text">
      {variant === "lead" && post.caption && <p className="lead-caption">{post.caption}</p>}
      <Link href={"/category/" + post.category} className="section-label">{category.name}</Link>
      <h2><Link href={"/blog/" + post.slug}>{post.title}</Link></h2>
      {variant !== "compact" && <p className="editorial-dek">{post.excerpt}</p>}
      <span className="editorial-date">{post.draft ? "Awaiting editorial review" : formatDate(post.date)}</span>
    </div>
  </article>;
}
