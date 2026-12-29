import "./themes.css";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { Footer, Header } from "@/components";
import { baseURL, defaultTheme, person, siteData, themes } from "@/resources";

// Headings use Space Grotesk and body text uses Inter.
const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});
const text = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-text",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(baseURL),
  title: { default: `${person.name} | ${person.role}`, template: `%s | ${person.name}` },
  description: person.biography,
  keywords: siteData.keywords,
  authors: [{ name: person.name, url: baseURL }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: person.name,
    title: `${person.name} | ${person.role}`,
    description: person.biography,
    url: baseURL,
    images: [
      {
        url: `/api/og/generate?title=${encodeURIComponent(person.name)}`,
        width: 1280,
        height: 720,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
    { media: "(prefers-color-scheme: light)", color: "#f0ebff" },
  ],
};

// Runs before the first paint: the theme and mode the visitor chose last time, or the
// default world (owl) in dark mode (navy + violet + white). A link can carry a choice too
// (?theme=fox&mode=light), which is then remembered like any other.
const themeInit = `(function(){var d=document.documentElement,t,m,q=new URLSearchParams(location.search),ok=(d.getAttribute("data-themes")||"").split(" ");
try{if(ok.indexOf(q.get("theme"))>=0)localStorage.setItem("theme",q.get("theme"));if(q.get("mode")==="light"||q.get("mode")==="dark")localStorage.setItem("mode",q.get("mode"));
t=localStorage.getItem("theme");m=localStorage.getItem("mode")}catch(e){t=q.get("theme");m=q.get("mode")}
if(ok.indexOf(t)<0)t=d.getAttribute("data-theme");
if(m!=="light"&&m!=="dark")m="dark";
d.dataset.theme=t;d.dataset.mode=m})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  url: baseURL,
  ...(person.avatar ? { image: `${baseURL}${person.avatar}` } : {}),
  jobTitle: person.role,
  description: person.biography,
  ...(siteData.studio
    ? { worksFor: { "@type": "Organization", name: siteData.studio.name, url: siteData.studio.url } }
    : {}),
  sameAs: siteData.social.map((item) => item.link).filter((link) => link.startsWith("https://")),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme={defaultTheme}
      data-themes={themes.map((theme) => theme.id).join(" ")}
      data-mode="dark"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${text.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: our own script, set before paint */}
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <noscript>
          <style>{".reveal{opacity:1;transform:none}"}</style>
        </noscript>
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: structured data
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
