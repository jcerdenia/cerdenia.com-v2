import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Footer from "./components/Footer";
import Header from "./components/Header";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Joshua Cerdenia",
  description: "Composer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${inter.variable} subpixel-antialiased`}>
        <main className="flex min-h-screen flex-col bg-white font-sans">
          <div className="mx-auto w-full max-w-5xl flex-1 px-6 pt-12 pb-12 sm:px-16 sm:pt-20 sm:pb-20">
            <Header />
            <div className="w-full max-w-3xl">{children}</div>
          </div>
          <div className="mx-auto w-full max-w-5xl px-6 pb-10 sm:px-16">
            <Footer />
          </div>
        </main>
        <Analytics />
      </body>
    </html>
  );
}
