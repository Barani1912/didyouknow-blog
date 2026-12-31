import Image from "next/image";
import type { Post } from "@/lib/posts-base";

export default function StoryImage({ post, lead = false, sizes = "100vw" }: {
  post: Post; lead?: boolean; sizes?: string;
}) {
  return <picture className="absolute inset-0 block">
    {post.image.startsWith("/images/editorial/") && <source type="image/webp"
      srcSet={`${post.image.replace(".webp", "-480.webp")} 480w, ${(post.imageWidth || 1600) > 960 ? post.image.replace(".webp", "-960.webp") + " 960w, " : ""}${post.image} ${post.imageWidth || 1600}w`} sizes={sizes} />}
    <Image src={post.image} alt={post.alt} fill sizes={sizes} loading={lead ? "eager" : "lazy"}
      fetchPriority={lead ? "high" : undefined} className="object-cover" style={{ objectPosition: post.focalPoint }} />
  </picture>;
}
