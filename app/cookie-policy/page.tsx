import Link from "next/link";
import PageHeading from "@/components/PageHeading";

export const metadata = {
  title: "Cookie policy",
  description: "Browser storage used by DIDYOUKNOW.",
  alternates: { canonical: "/cookie-policy" },
};

export default function Page() {
  return <article className="mx-auto max-w-3xl px-3"><PageHeading title={metadata.title} description={metadata.description} />
    <div className="story-copy"><h2>Display preference</h2>
      <p>When you change the colour theme, the site writes a value called <code>theme</code> to session storage. This lets the same tab remember your choice as you read other pages. Clearing site data removes it.</p>
      <h2>Banner and optional services</h2>
      <p>The site’s optional preference banner can remember a response in local storage under <code>cookie-consent</code>. When the banner is disabled, the banner component does not access that value. You can remove a value saved on an earlier visit through your browser’s site-data settings.</p>
      <p>The application currently includes no advertising or analytics tags. Hosting infrastructure may use its own operational mechanisms. See the <Link href="/privacy-policy">privacy policy</Link> for how page requests are handled.</p></div>
  </article>;
}
