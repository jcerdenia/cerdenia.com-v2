import Link from "next/link";
import { localizePath, type Lang } from "@/lib/i18n";
import NavLinks from "./NavLinks";

export default function Header({ lang }: { lang: Lang }) {
  return (
    <header className="mb-8 flex flex-col gap-3 pb-5 sm:mb-10 sm:flex-row sm:items-baseline sm:justify-between sm:pb-6">
      <Link
        href={localizePath("/", lang)}
        className="font-sans text-3xl font-semibold tracking-tight no-underline sm:text-4xl"
      >
        Joshua Cerdenia
      </Link>
      <NavLinks lang={lang} />
    </header>
  );
}
