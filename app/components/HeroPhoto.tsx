import Image from "next/image";
import ReactMarkdown from "react-markdown";

interface HeroPhotoProps {
  src: string;
  caption?: string;
  alt?: string;
  priority?: boolean;
}

export default function HeroPhoto({
  src,
  caption,
  alt = "Joshua Cerdenia",
  priority = true,
}: HeroPhotoProps) {
  return (
    <figure className="mb-8 sm:mb-10">
      <Image
        src={src}
        alt={alt}
        width={800}
        height={500}
        className="w-full object-cover"
        priority={priority}
      />
      {caption && (
        <figcaption className="mt-2 text-sm text-zinc-500">
          <ReactMarkdown
            components={{
              p: ({ children }) => <>{children}</>,
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {children}
                </a>
              ),
            }}
          >
            {caption}
          </ReactMarkdown>
        </figcaption>
      )}
    </figure>
  );
}
