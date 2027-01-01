import fs from "fs";
import path from "path";
import type { Lang } from "./i18n";

const DIR = path.join(process.cwd(), "content");

/**
 * Reads `content/<name>.md`, or `content/<name>.es.md` for Spanish. Falls back
 * to English if there is no Spanish file; `lang` is the language returned.
 */
export function getContent(
  name: string,
  lang: Lang
): { content: string; lang: Lang } {
  if (lang !== "en") {
    const translated = path.join(DIR, `${name}.${lang}.md`);
    if (fs.existsSync(translated)) {
      return { content: fs.readFileSync(translated, "utf8"), lang };
    }
  }
  return {
    content: fs.readFileSync(path.join(DIR, `${name}.md`), "utf8"),
    lang: "en",
  };
}
