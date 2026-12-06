import type { Metadata } from "next";
import Script from "next/script";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/fraunces";
import { existsSync } from "node:fs";
import path from "node:path";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/content/site";

const resumePath = site.resumeUrl
  ? path.join(process.cwd(), "public", site.resumeUrl.replace(/^\/+/, ""))
  : "";
const showResume = Boolean(resumePath && existsSync(resumePath));

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  alternates: { canonical: "/" },
  title: { default: site.pageTitle, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: {
    title: site.pageTitle,
    description: site.description,
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.pageTitle,
    description: site.description,
    images: ["/opengraph-image"],
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head>
        <Script id="portfolio-theme-init" strategy="beforeInteractive">
          {'document.documentElement.classList.add("js");try{var t=localStorage.getItem("portfolio-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}'}
        </Script>
      </head>
      <body className="font-sans">
        <a
          href="#main"
          className="skip-link button-primary"
        >
          Skip to content
        </a>
        <Header showResume={showResume} />
        <main id="main" className="page-width pb-8">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
