export const SITE_URL = "https://iptvsamsung.site";
export const SITE_NAME = "IPTV Samsung";
export const SITE_TAGLINE = "4K Nativo na sua Smart TV Samsung Tizen OS — 35.000+ canais sem travar";

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function canonicalUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export interface PageSeo {
  title: string;
  description: string;
  path: string;
  image?: string;
  ogType?: "website" | "article";
}

export function pageMeta({ title, description, path, image, ogType = "website" }: PageSeo) {
  const url = absoluteUrl(path);
  const ogImg = image ?? "/og-image.webp";
  const absImg = absoluteUrl(ogImg);
  const meta: Array<Record<string, string>> = [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:type", content: ogType },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "pt_BR" },
    { property: "og:image", content: absImg },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: absImg },
  ];

  return {
    meta,
    links: [{ rel: "canonical", href: canonicalUrl(path) }],
  };
}
