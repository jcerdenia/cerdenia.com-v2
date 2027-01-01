import { Inter, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Footer from "./Footer";
import Header from "./Header";
import type { Lang } from "@/lib/i18n";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export default function SiteLayout({
  lang,
  children,
}: Readonly<{
  lang: Lang;
  children: React.ReactNode;
}>) {
  return (
    <html lang={lang} className={`${inter.variable} ${newsreader.variable}`}>
      <body className="subpixel-antialiased">
        <main className="flex min-h-screen flex-col bg-white font-serif">
          <div className="mx-auto w-full max-w-5xl flex-1 px-6 pt-12 pb-12 sm:px-16 sm:pt-20 sm:pb-20">
            <Header lang={lang} />
            <div className="w-full max-w-3xl">{children}</div>
          </div>
          <div className="mx-auto w-full max-w-5xl px-6 pb-10 sm:px-16">
            <Footer lang={lang} />
          </div>
        </main>
        <Analytics />
      </body>
    </html>
  );
}
