import type { BreadcrumbItem } from "@/types";
import { SITE } from "@/config";

type Args = {
  canonicalURL: string;
  siteURL: string;
  headline: string;
  description: string;
  image: string;
  author: string;
  profile?: string;
  pubDatetime?: Date;
  modDatetime?: Date | null;
  tags?: string[];
  breadcrumbs?: BreadcrumbItem[];
};

/** ページの JSON-LD を組み立てる。
 *
 * BlogPosting は記事ページ（pubDatetime があるページ）だけに出す。
 * トップ・タグ一覧・about まで記事扱いにすると datePublished が空になり、
 * 構造化データとして無効になるため。
 */
export default function getStructuredData({
  canonicalURL,
  siteURL,
  headline,
  description,
  image,
  author,
  profile,
  pubDatetime,
  modDatetime,
  tags = [],
  breadcrumbs = [],
}: Args) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${siteURL}#website`,
      url: siteURL,
      name: SITE.title,
      description: SITE.desc,
      inLanguage: SITE.lang,
    },
  ];

  if (pubDatetime) {
    graph.push({
      "@type": "BlogPosting",
      "@id": `${canonicalURL}#article`,
      isPartOf: { "@id": `${siteURL}#website` },
      mainEntityOfPage: canonicalURL,
      url: canonicalURL,
      headline,
      description,
      image,
      datePublished: pubDatetime.toISOString(),
      ...(modDatetime && { dateModified: modDatetime.toISOString() }),
      inLanguage: SITE.lang,
      author: [
        {
          "@type": "Person",
          name: author,
          ...(profile && { url: profile }),
        },
      ],
      ...(tags.length > 0 && { keywords: tags.join(", ") }),
    });
  }

  if (breadcrumbs.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        item: new URL(item.url, siteURL).href,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
