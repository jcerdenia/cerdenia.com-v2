import Link from "next/link";
import { FaEnvelope } from "react-icons/fa";
import { dictionaries, localizePath, TIME_ZONE, type Lang } from "@/lib/i18n";

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="w-full max-w-3xl">
      <div className="flex items-center gap-4 pt-6">
        <p className="text-sm text-zinc-400">
          &copy; {new Date().toLocaleDateString("en-GB", { year: "numeric", timeZone: TIME_ZONE })}{" "}
          <Link href={localizePath("/", lang)} className="no-underline">
            cerdenia.com
          </Link>
        </p>
        <a
          href="mailto:joshua@cerdenia.com"
          aria-label={dictionaries[lang].email}
          className="no-underline text-zinc-400 transition-colors hover:text-zinc-900"
        >
          <FaEnvelope size={16} />
        </a>
      </div>
    </footer>
  );
}
