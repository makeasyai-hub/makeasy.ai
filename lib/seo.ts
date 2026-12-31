import type { Metadata } from "next";

export const SITE_URL = "https://www.makeasyai.dev";
export const SITE_NAME = "MakeasyAI";

type PageMeta = Metadata & {
  title?: Metadata["title"];
  description?: string | null;
};

function plainTitle(title: Metadata["title"]): string | undefined {
  if (!title) return undefined;
  if (typeof title === "string") return `${title} | ${SITE_NAME}`;
  if ("absolute" in title && title.absolute) return title.absolute;
  if ("default" in title && title.default) return title.default;
  return undefined;
}

/**
 * Adds a canonical link and page-specific link previews (Open Graph and X)
 * to a page's metadata. The share image comes from app/opengraph-image.png.
 */
export function withSeo(path: string, meta: PageMeta): Metadata {
  const title = plainTitle(meta.title);
  const description = meta.description ?? undefined;
  return {
    ...meta,
    alternates: { ...meta.alternates, canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en",
      url: path,
      title,
      description,
      ...meta.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...meta.twitter,
    },
  };
}
