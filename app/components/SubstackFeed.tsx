import Image from "next/image";
import { getSubstackFeed, SUBSTACK_URL } from "@/lib/substack";
import Link from "next/link";

interface SubstackFeedProps {
  limit?: number;
  headerText?: string;
  linkText?: string;
}

function formatDate(dateString: string): string {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export default async function SubstackFeed({
  limit = 5,
  headerText,
  linkText,
}: SubstackFeedProps) {
  const { title: feedTitle, posts } = await getSubstackFeed(limit);

  if (posts.length === 0) return null;

  const heading = headerText ?? (feedTitle || "Latest on Substack");

  return (
    <section className="mb-12 sm:mb-16" aria-labelledby="substack-heading">
      <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-zinc-200 pb-3">
        <h2
          id="substack-heading"
          className="text-sm font-medium tracking-wide text-zinc-900 uppercase"
        >
          {heading}
        </h2>
        {linkText && (
          <a
            href={SUBSTACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-zinc-600 no-underline hover:text-zinc-900 hover:underline underline-offset-4"
          >
            {linkText} →
          </a>
        )}
      </div>

      <ul className="divide-y divide-zinc-200">
        {posts.map((post) => (
          <li key={post.link}>
            <a
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4 py-5 no-underline sm:flex-row sm:items-start sm:gap-5"
            >
              {post.image && (
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-zinc-100 sm:w-40">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              )}

              <div className="min-w-0 flex-1">
                {post.pubDate && (
                  <time
                    dateTime={
                      Number.isNaN(new Date(post.pubDate).getTime())
                        ? undefined
                        : new Date(post.pubDate).toISOString()
                    }
                    className="mb-1 block text-xs text-zinc-500"
                  >
                    {formatDate(post.pubDate)}
                  </time>
                )}
                <h3 className="text-base font-medium leading-snug text-zinc-900 underline-offset-4 group-hover:underline sm:text-lg">
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="mt-1.5 line-clamp-2 leading-6 text-zinc-600">
                    {post.excerpt}
                  </p>
                )}
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-4">
        Read more at <Link href={SUBSTACK_URL}><em>{feedTitle}</em></Link>. →
      </div>
    </section>
  );
}
