import type { CmsPublicationRecord } from "./publication-cms-contract";

type PayloadNewsRecord = {
  id: number | string;
  title: string;
  slug: string;
  description?: string | null;
  contentHTML?: string | null;
  publishedAt?: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
};

export function adaptPayloadNews(
  record: PayloadNewsRecord,
): CmsPublicationRecord | undefined {
  if (record.status !== "published") {
    return undefined;
  }

  if (
    !record.title?.trim() ||
    !record.slug?.trim() ||
    !record.publishedAt ||
    !Number.isFinite(Date.parse(record.publishedAt))
  ) {
    return undefined;
  }

  const paragraphs = (record.contentHTML ?? "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(?:p|div|h[1-6]|li)>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);

  return {
    id: String(record.id),
    title: record.title,
    slug: record.slug,
    type: "news",
    status: "published",
    excerpt: record.description ?? "",
    content: paragraphs,
    contentHTML: record.contentHTML ?? undefined,
    publishedAt: record.publishedAt,
    createdAt: record.createdAt,
    updatedAt: record.updatedAt,
  };
}