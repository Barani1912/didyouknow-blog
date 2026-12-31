import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://didyouknow.in"),
  title: {
    template: "%s | DIDYOUKNOW",
    default: "DIDYOUKNOW",
  },
  description: "World news, technology, public health and local notices from DIDYOUKNOW.",
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "DIDYOUKNOW",
    description: "World news, technology, public health and local notices from DIDYOUKNOW.",
    type: "website",
    locale: "en_US",
    siteName: "DIDYOUKNOW",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "DIDYOUKNOW Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DIDYOUKNOW",
    description: "World news, technology, public health and local notices from DIDYOUKNOW.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${playfair.variable} ${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = sessionStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                    document.documentElement.classList.remove('light');
                  } else {
                    document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="site-main flex-1">
          {children}
        </main>
        <Footer />
        {process.env.COOKIE_CONSENT_UI_ENABLED === "true" && <CookieConsent />}
      </body>
    </html>
  );
}
