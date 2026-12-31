import Link from "next/link";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="mb-8 flex flex-col gap-3 border-b border-zinc-200 pb-5 sm:mb-10 sm:flex-row sm:items-baseline sm:justify-between sm:pb-6">
      <Link
        href="/"
        className="text-3xl font-semibold tracking-tight no-underline sm:text-4xl"
      >
        Joshua Cerdenia
      </Link>
      <NavLinks />
    </header>
  );
}
