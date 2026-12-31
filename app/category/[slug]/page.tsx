import { notFound } from "next/navigation";
import { getCategoryBySlug, getPostsByCategory, categories } from "@/lib/posts";
import PageHeading from "@/components/PageHeading";
import EditorialCard from "@/components/EditorialCard";

import Link from "next/link";
import { Metadata } from "next";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  const imageUrl = ["health", "tech", "trending"].includes(slug)
    ? `/images/${slug}.webp`
    : "/logo.png";

  return {
    title: category.name,
    description: category.description,
    robots: getPostsByCategory(slug).length ? undefined : { index: false, follow: true },
    alternates: {
      canonical: `https://didyouknow.in/category/${category.slug}`,
    },
    openGraph: {
      title: `${category.name} | DIDYOUKNOW`,
      description: category.description,
      url: `https://didyouknow.in/category/${category.slug}`,
      siteName: "DIDYOUKNOW",
      images: [
        {
          url: imageUrl,
          alt: `${category.name} on DIDYOUKNOW`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${category.name} | DIDYOUKNOW`,
      description: category.description,
      images: [imageUrl],
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryPosts = getPostsByCategory(slug);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${category.name} Articles | DIDYOUKNOW`,
    "description": category.description,
    "url": `https://didyouknow.in/category/${category.slug}`,
    "publisher": {
      "@type": "Organization",
      "name": "DIDYOUKNOW",
    },
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": categoryPosts.length,
      "itemListElement": categoryPosts.map((post, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "url": `https://didyouknow.in/blog/${post.slug}`,
        "name": post.title,
      })),
    },
  };

  return (
    <div className="space-y-16">
      {/* JSON-LD Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      {/* Category Header */}
      <PageHeading title={category.name} description={category.description} />

      {/* Posts Section */}
      {categoryPosts.length > 0 ? (
        <div className="space-y-12">
          {/* Hero treatment for the most recent post */}
          <div className="max-w-4xl mx-auto border-b border-theme-border pb-12">
            <EditorialCard post={categoryPosts[0]} variant="feature" />
          </div>

          {/* Grid list layout for the rest */}
          {categoryPosts.length > 1 && (
            <div className="max-w-3xl">
              {categoryPosts.slice(1).map((post) => (
                <EditorialCard key={post.slug} post={post} variant="compact" />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="font-sans text-base text-theme-muted">
            No posts yet in this category.
          </p>
        </div>
      )}

      {/* Back Link */}
      <div className="pt-6">
        <Link
          href="/"
          className="font-sans text-sm uppercase tracking-widest font-semibold text-theme-fg hover:text-theme-muted underline underline-offset-4 decoration-theme-border decoration-1 transition-colors"
        >
          ← Back to All Posts
        </Link>
      </div>
    </div>
  );
}
