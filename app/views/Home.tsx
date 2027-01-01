import SubstackFeed from "../components/SubstackFeed";
import type { Lang } from "@/lib/i18n";

export default function Home({ lang }: { lang: Lang }) {
  return <SubstackFeed lang={lang} limit={5} />;
}
