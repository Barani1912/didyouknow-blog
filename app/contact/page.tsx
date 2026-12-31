import Link from "next/link";
import PageHeading from "@/components/PageHeading";

export const metadata = {
  title: "Contact",
  description: "Editorial enquiries, source information and corrections.",
  alternates: { canonical: "/contact" },
};

export default function Page() {
  return <article className="mx-auto max-w-3xl px-3"><PageHeading title={metadata.title} description={metadata.description} />
    <div className="story-copy"><p>For a correction, include the article URL, the wording you are querying and a link to the evidence. Read the <Link href="/corrections-policy">corrections policy</Link> for how changes are recorded.</p>{process.env.EDITORIAL_CONTACT_EMAIL ? <p>
      <a href={"mailto:" + process.env.EDITORIAL_CONTACT_EMAIL}>{process.env.EDITORIAL_CONTACT_EMAIL}</a>
      </p> : <p>The editorial contact address is awaiting confirmation. Online submissions are currently unavailable.</p>}</div>
  </article>;
}
