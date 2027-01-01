"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/music", label: "Music" },
  { href: "/contact", label: "Contact" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-5 sm:gap-7">
      {links.map(({ href, label }) => {
        const isActive =
          href === "/"
            ? pathname === "/"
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
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
