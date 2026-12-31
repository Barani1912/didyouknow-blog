import Link from "next/link";
import PageHeading from "@/components/PageHeading";

export const metadata = {
  title: "Editorial policy",
  description: "How DIDYOUKNOW sources, reviews and credits its coverage.",
  alternates: { canonical: "/editorial-policy" },
};

export default function Page() {
  return <article className="mx-auto max-w-3xl px-3"><PageHeading title={metadata.title} description={metadata.description} />
    <div className="story-copy"><h2>Sources and scope</h2>
      <p>We link to the documents behind new stories and identify who made each claim. Dates on health bulletins, public notices and developing stories show the period the information covers. Readers should consult the issuing authority for changes.</p>
      <h2>Review and attribution</h2>
      <p>Tools may assist with research, drafting and illustrations. Before publication a human editor must read the underlying sources, verify dates and figures, review the headline and sign off on the copy. We label generated illustrations. We identify firsthand reporting only when the contributor actually witnessed the events or conducted the interview.</p>
      <h2>Changes after publication</h2>
      <p>Substantive corrections carry a dated note on the article. <Link href="/corrections-policy">How to request a correction</Link>.</p></div>
  </article>;
}
