import ReactMarkdown from "react-markdown";
import PageTitle from "../components/PageTitle";
import { getContent } from "@/lib/content";
import { dictionaries, type Lang } from "@/lib/i18n";

export default function About({ lang }: { lang: Lang }) {
  const { content, lang: contentLang } = getContent("about", lang);

  return (
    <>
      <PageTitle>{dictionaries[lang].about}</PageTitle>

      <div lang={contentLang} className="max-w-2xl mb-10">
        <ReactMarkdown
          components={{
            p: ({ children }) => (
              <p className="mb-5 leading-relaxed">{children}</p>
            ),
            a: ({ href, children }) => (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>

      {/*<div>
        <a
          href="https://drive.google.com/drive/folders/1DGzXOmAL-m-obzNBZD5iO6Oa1rpBXG7E?usp=sharing"
          target="_blank"
          rel="noopener noreferrer"
        >
          Photos & Bios for Press
        </a>
      </div>*/}
    </>
  );
}
