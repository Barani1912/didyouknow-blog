import Link from "next/link";
import PageHeading from "@/components/PageHeading";

export const metadata = {
  title: "Privacy policy",
  description: "How didyouknow.in handles page requests, display preferences and external links.",
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <article className="mx-auto max-w-3xl px-3"><PageHeading title={metadata.title} description={metadata.description} />
    <div className="story-copy"><p>Loading a page sends a request to the hosting service. It receives technical details needed to return the page, including the requested address, IP address and browser headers. Hosting providers may process operational logs.</p>
      <p>The publication’s pages load without an advertising tag or audience analytics script. Images and fonts are served with the site. Choosing a display theme saves that preference in your browser tab. The <Link href="/cookie-policy">cookie policy</Link> explains this storage.</p>
      <p>Following a source or sharing link opens another service with its own privacy practices. If you email the publication, your email provider handles delivery and the recipient receives the information you choose to send. For privacy enquiries, see <Link href="/contact">Contact</Link>.</p></div>
  </article>;
}
