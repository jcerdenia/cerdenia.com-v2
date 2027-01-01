"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  dictionaries,
  getCounterpart,
  localizePath,
  PAGES,
  type Lang,
} from "@/lib/i18n";

const LANGUAGE_NAMES: Record<Lang, string> = { en: "English", es: "Español" };

export default function NavLinks({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const counterpart = getCounterpart(pathname, lang);

  return (
    <nav aria-label={dictionaries[lang].mainNavigation} className="flex flex-wrap items-center gap-5 sm:gap-7">
      {PAGES.map(({ path, label }) => {
        const href = localizePath(path, lang);
        const isActive =
          path === "/"
            ? pathname === href
            : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`font-sans text-sm tracking-wide transition-colors underline-offset-4 ${isActive
              ? "text-zinc-900 underline"
              : "text-zinc-600 no-underline hover:text-zinc-900 hover:underline"
              }`}
          >
            {label[lang]}
          </Link>
        );
      })}
      {counterpart && (
        <Link
          href={counterpart.href}
          hrefLang={counterpart.lang}
          lang={counterpart.lang}
          className="font-sans text-sm tracking-wide text-zinc-400 no-underline transition-colors underline-offset-4 hover:text-zinc-900 hover:underline"
        >
          {LANGUAGE_NAMES[counterpart.lang]}
        </Link>
      )}
    </nav>
  );
}
