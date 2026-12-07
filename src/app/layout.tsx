import type { Metadata } from "next";
import { Geist_Mono, Handjet, Inter } from "next/font/google";
import "./globals.css";
import "./notebook.css";
import { PageNavigation } from "@/components/page-navigation";
import { ScrollEdges } from "@/components/scroll-edges";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroll } from "@/components/smooth-scroll";
import { cn } from "@/lib/utils";

const geistSans = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

const handjet = Handjet({
  variable: "--font-handjet",
  subsets: ["latin"],
  weight: "variable",
  preload: false,
});

export const metadata: Metadata = {
  title: "Yash Sonalekar",
  description:
    "Yash Sonalekar, backend engineer working with cloud and DevOps. Python, TypeScript, Rust, and agentic systems. Open to summer 2027 internships.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        handjet.variable,
        "font-sans",
      )}
    >
      <head>
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Static theme bootstrap contains no user input.
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('portfolio-theme');document.documentElement.classList.toggle('dark',t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches));}catch(e){document.documentElement.classList.toggle('dark',window.matchMedia('(prefers-color-scheme: dark)').matches);}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <PageNavigation>
          <SiteHeader />
          <SmoothScroll>{children}</SmoothScroll>
          <ScrollEdges />
        </PageNavigation>
      </body>
    </html>
  );
}
