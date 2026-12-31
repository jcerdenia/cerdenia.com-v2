import fs from "fs";
import path from "path";
import ReactMarkdown from "react-markdown";
import PageTitle from "../components/PageTitle";

export default function Bio() {
  const content = fs.readFileSync(
    path.join(process.cwd(), "content/bio.md"),
    "utf8"
  );

  return (
    <>
      <PageTitle>Biography</PageTitle>

        <div className="mb-10">
          <a
            href="https://drive.google.com/drive/folders/1DGzXOmAL-m-obzNBZD5iO6Oa1rpBXG7E?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            Photos & Bios for Press
          </a>
        </div>

        <div className="max-w-2xl">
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
    </>
  );
}
