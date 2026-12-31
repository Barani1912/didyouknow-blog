import Link from "next/link";
import PageHeading from "@/components/PageHeading";

export const metadata = {
  title: "Corrections policy",
  description: "How to flag an error and find the correction on an article.",
  alternates: { canonical: "/corrections-policy" },
};

export default function Page() {
  return <article className="mx-auto max-w-3xl px-3"><PageHeading title={metadata.title} description={metadata.description} />
    <div className="story-copy"><p>Send the story URL, the passage in question and any source that supports the change through our <Link href="/contact">contact page</Link>. Avoid including private medical, voter or identity records.</p>
      <h2>What readers will see</h2>
      <p>When a substantive factual error is confirmed, we correct the passage and append a dated note explaining the original error and the change. Earlier correction notes stay on the article. The original publication date is retained. A separate updated date records substantive revisions.</p></div>
  </article>;
}
