import type { Metadata } from "next";
import { Geist_Mono, Handjet, Inter } from "next/font/google";
import "./globals.css";
import "./notebook.css";
import { InterfaceSound } from "@/components/interface-sound";
import { PageNavigation } from "@/components/page-navigation";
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
  metadataBase: new URL("https://yash-sonalekar.vercel.app"),
  title: "Yash Sonalekar",
  description:
    "Yash Sonalekar, backend engineer working with cloud and DevOps. Python, TypeScript, Rust, and agentic systems. Open to summer 2027 internships.",
  openGraph: {
    type: "website",
    siteName: "Yash Sonalekar",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        handjet.variable,
        "font-sans",
      )}
    >
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <InterfaceSound />
        <PageNavigation>
          <SiteHeader />
          <SmoothScroll>{children}</SmoothScroll>
        </PageNavigation>
      </body>
    </html>
  );
}
