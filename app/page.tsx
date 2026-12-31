import Footer from "./components/Footer";
import HeroPhoto from "./components/HeroPhoto";
import NavLinks from "./components/NavLinks";
import SubstackFeed from "./components/SubstackFeed";
import Link from "next/link";
import PullQuote from "./components/PullQuote";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-white font-sans">
      <div className="mx-auto w-full max-w-4xl flex-1 px-6 py-12 sm:px-16 sm:py-20">
        {/* Name + title */}
        <div className="mb-8 sm:mb-10">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            <Link href="/" className="no-underline">Joshua Cerdenia</Link>
          </h1>
        </div>

        <HeroPhoto
          src="/tfo.jpeg"
          caption="Photo: The Florida Orchestra (2023)"
        />

        <PullQuote />

        <SubstackFeed limit={3} />

        <NavLinks />
      </div>

      <Footer />
    </main>
  );
}
