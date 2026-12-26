import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Figtree, Inter } from "next/font/google";
import { installScript } from "@/components/docs/install-choice";
import { themeScript } from "@/components/theme";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
/** Only for the logo and large headings. */
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

const title = "Throwback UI";
const description = "Open source, retro-style React components, built on Base UI and Tailwind CSS.";

export const metadata: Metadata = {
  metadataBase: new URL("https://throwbackui.com"),
  title: { default: title, template: `%s · ${title}` },
  description,
  openGraph: { type: "website", siteName: title, title, description, url: "/" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f5f7" },
    { media: "(prefers-color-scheme: dark)", color: "#101216" },
  ],
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-install="shadcn"
      // Links inside a page scroll smoothly. This tells Next.js to open a new page at the top right away.
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${figtree.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: `${themeScript};${installScript}` }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
