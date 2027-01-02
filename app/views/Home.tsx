import HeroPhoto from "../components/HeroPhoto";
import SubstackFeed from "../components/SubstackFeed";
import type { Lang } from "@/lib/i18n";
import { dictionaries } from "@/lib/i18n";

export default function Home({ lang }: { lang: Lang }) {
  return <div>
    <HeroPhoto src="/oido.jpg" caption={dictionaries[lang].heroCaption} />
    <SubstackFeed lang={lang} limit={5} />
  </div>
}
