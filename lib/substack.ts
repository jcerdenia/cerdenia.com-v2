export interface SubstackPost {
  title: string;
  link: string;
  pubDate: string;
  excerpt: string;
  image: string | null;
}

export interface SubstackFeedData {
  title: string;
  posts: SubstackPost[];
}

export const SUBSTACK_URL = "https://jcerdenia.substack.com";
export const SUBSTACK_FEED_URL = `${SUBSTACK_URL}/feed`;

function unwrapCdata(value: string): string {
  return value.replace(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/, "$1").trim();
}

function decodeHtmlEntities(value: string): string {
  return value
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec: string) =>
      String.fromCodePoint(parseInt(dec, 10)),
    )
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function extractTag(block: string, tag: string): string {
  const escaped = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = block.match(
    new RegExp(`<${escaped}(?:\\s[^>]*)?>([\\s\\S]*?)</${escaped}>`, "i"),
  );
  if (!match) return "";
  return decodeHtmlEntities(unwrapCdata(match[1]));
}

function extractImage(itemXml: string): string | null {
  const enclosure = itemXml.match(/<enclosure\b[^>]*\burl="([^"]+)"/i);
  if (enclosure?.[1]) {
    return decodeHtmlEntities(enclosure[1]);
  }

  const content = extractTag(itemXml, "content:encoded");
  const img = content.match(/<img\b[^>]*\bsrc="([^"]+)"/i);
  if (img?.[1]) {
    return decodeHtmlEntities(img[1]);
  }

  return null;
}

function parseRssItems(xml: string, limit: number): SubstackPost[] {
  const items = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];

  return items
    .slice(0, limit)
    .map((itemXml) => {
      const title = extractTag(itemXml, "title");
      const link = extractTag(itemXml, "link");
      const pubDate = extractTag(itemXml, "pubDate");
      const excerpt = stripHtml(extractTag(itemXml, "description"));
      const image = extractImage(itemXml);

      return { title, link, pubDate, excerpt, image };
    })
    .filter((post) => post.title && post.link);
}

function extractFeedTitle(xml: string): string {
  const beforeItems = xml.split(/<item\b/i)[0] ?? "";
  const withoutImage = beforeItems.replace(/<image\b[\s\S]*?<\/image>/gi, "");
  return extractTag(withoutImage, "title");
}

export async function getSubstackFeed(limit = 5): Promise<SubstackFeedData> {
  try {
    const res = await fetch(SUBSTACK_FEED_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) return { title: "", posts: [] };

    const xml = await res.text();
    return {
      title: extractFeedTitle(xml),
      posts: parseRssItems(xml, limit),
    };
  } catch {
    return { title: "", posts: [] };
  }
}

export async function getSubstackPosts(limit = 5): Promise<SubstackPost[]> {
  const { posts } = await getSubstackFeed(limit);
  return posts;
}
