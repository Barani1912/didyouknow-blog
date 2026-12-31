import Link from "next/link";
import { posts } from "@/lib/posts";
import EditorialCard from "@/components/EditorialCard";

export const metadata = {
  title: { absolute: "DIDYOUKNOW | World news, technology, health and local notices" },
  alternates: { canonical: "/" },
};
export default function Home() {
  const edition = [...posts].sort((a, b) => a.homeOrder - b.homeOrder);
  const news = edition.filter(post => post.category !== "notice");
  const notices = edition.filter(post => post.category === "notice");
  const lead = news[0] || notices[0];
  const supporting = news.slice(1, 4);
  const remaining = news.slice(4);
  const local = notices.filter(post => post.slug !== lead?.slug);
  return <div className="edition">
    <h1 className="sr-only">DIDYOUKNOW — World news, technology, health and local stories</h1>
    {lead && <section aria-label="Top stories" className={supporting.length ? "edition-opening" : "edition-single"}>
      <EditorialCard post={lead} variant="lead" />
      {supporting.length > 0 && <aside className="edition-sidebar">
        <h2 className="section-heading-small">In the headlines</h2>
        {supporting.map(post => <EditorialCard key={post.slug} post={post} variant="compact" />)}
      </aside>}
    </section>}
    {remaining.length > 0 && <section className="edition-section">
      <div className="section-heading"><h2>A closer look</h2><span>Technology &amp; health</span></div>
      <div className="edition-pair">{remaining.map(post => <EditorialCard key={post.slug} post={post} />)}</div>
    </section>}
    {local.length > 0 && <section className="edition-section">
      <div className="section-heading"><div><Link className="section-label" href="/category/notice">Notice</Link><h2>Closer to home</h2></div><Link href="/category/notice">Explore Karaikal →</Link></div>
      <div className="edition-local">{local.map((post, index) => <EditorialCard key={post.slug} post={post} variant={index === 0 ? "feature" : "card"} />)}</div>
    </section>}
  </div>;
}
