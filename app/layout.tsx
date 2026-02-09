import type { Metadata } from "next";
import "./globals.css";
import { Cinzel, Inter } from "next/font/google";
import { VeilProvider } from "@/components/veil-provider";

import { SiteShell } from "@/components/site-shell";


const display = Cinzel({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
});


export const metadata: Metadata = {
  title: "Verba Maximus 2026 | Luna Obscura",
  description:
    "Verba Maximus (BITS Pilani Hyderabad) — Luna Obscura. Dark side of the moon. Events, Verble, quizzes, and more.",
 icons: [
  { rel: "icon", url: "/favicon.ico" },
  { rel: "apple-touch-icon", url: "/apple-touch-icon.png" },
],

};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
  lang="en"
  className={`${display.variable} ${body.variable}`}
  data-veil="on"
>

      <body className="font-body">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-obsidian focus:px-4 focus:py-2 focus:text-gold-2 focus:shadow-glow"
        >
          Skip to content
        </a>

        <VeilProvider>
          <SiteShell>{children}</SiteShell>
        </VeilProvider>
      </body>
    </html>

  
  );
}

