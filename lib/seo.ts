import type { Metadata } from "next";
import { site } from "@/data/site";
import { allowsIndexing, canonicalUrl, validModifiedDate } from "@/lib/seo-policy";

export const homeTitle = "Enterprise AI Engineering Company | Truefox AI Inc.";
export const homeDescription = "Truefox AI is an enterprise AI engineering company with a Home Office in Canada and a Branch in India, building computer vision, private AI, agents, biometrics, edge systems and product engineering.";

export function publicRobots(): Metadata["robots"] {
  if (!allowsIndexing(process.env)) return { index: false, follow: false, googleBot: { index: false, follow: false } };
  return { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } };
}

type PageMetadataInput = {
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  article?: { publishedAt: string; updatedAt: string };
};

export function createPageMetadata(input: PageMetadataInput): Metadata {
  const url = canonicalUrl(site.url, input.path);
  const title = input.title.includes("|") ? input.title : `${input.title} | ${site.shortName}`;
  const social = {
    title, description: input.description, url, locale: "en_CA", siteName: site.name,
    images: [{ url: input.image || "/opengraph-image", width: input.imageWidth ?? 1200, height: input.imageHeight ?? 630, alt: input.imageAlt || input.title }]
  };
  return {
    title: { absolute: title },
    description: input.description,
    // There are no genuine alternate regional/language versions yet.
    alternates: { canonical: url },
    robots: publicRobots(),
    openGraph: input.article ? {
      ...social, type: "article",
      publishedTime: input.article.publishedAt,
      modifiedTime: validModifiedDate(input.article.updatedAt, input.article.publishedAt)
    } : { ...social, type: "website" },
    twitter: { card: "summary_large_image", title, description: input.description, images: [{ url: input.image || "/twitter-image", alt: input.imageAlt || input.title }] }
  };
}
