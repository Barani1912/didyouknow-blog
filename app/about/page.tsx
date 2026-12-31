import Link from "next/link";
import PageHeading from "@/components/PageHeading";

export const metadata = {
  title: "About DIDYOUKNOW",
  description: "DIDYOUKNOW publishes world news explainers, technology and health coverage, and local notices from Karaikal.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return <article className="mx-auto max-w-3xl px-3"><PageHeading title={metadata.title} description={metadata.description} />
    <div className="story-copy"><p>DIDYOUKNOW is the publishing name used on didyouknow.in. Our Notice section also preserves local features, including the original account of the Mangani Festival of Karaikal.</p>
      <p>New explainers identify their sources and distinguish official announcements from independently established facts. A publication byline identifies work issued under the DIDYOUKNOW name. Archive articles retain their original attribution where recorded.</p>
      <p>
      <Link href="/editorial-policy">Read our editorial policy</Link> or <Link href="/contact">contact the publication</Link>.</p></div>
  </article>;
}
