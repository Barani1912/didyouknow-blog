export const origin = "https://didyouknow.in";
export const categories = [
  { slug: "trending", name: "Trending", description: "World news, with the dates, decisions and documents behind each story." },
  { slug: "tech", name: "Tech News", description: "How technology affects the people who build, buy and use it." },
  { slug: "health", name: "Health", description: "Public health explained through official bulletins and dated evidence." },
  { slug: "notice", name: "Notice", description: "Local traditions and public notices for Karaikal and the surrounding region." },
];
export interface Post {
  homeOrder: number;
  imageSource?: string;
  imageLicense?: string;
  imageLicenseUrl?: string;
  caption?: string;
  focalPoint?: string;
  imageWidth?: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string[];
  author: string;
  date: string;
  checkedAt?: string;
  modified?: string;
  draft: boolean;
  featured: boolean;
  image: string;
  alt: string;
  credit: string;
  sources: { label: string; url: string }[];
  kind: "NewsArticle" | "BlogPosting";
  corrections: { date: string; text: string }[];
}
