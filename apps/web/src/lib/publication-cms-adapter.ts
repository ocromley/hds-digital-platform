import type { CmsPublicationRecord } from "./publication-cms-contract";
import type { Publication } from "./publication-model";

export function toPublicPublication(
  record: CmsPublicationRecord,
): Publication | undefined {
  if (record.status !== "published") {
    return undefined;
  }

  if (
    !record.publishedAt ||
    !Number.isFinite(Date.parse(record.publishedAt))
  ) {
    return undefined;
  }

  return {
    slug: record.slug,
    type: record.type,
    status: record.status,
    title: record.title,
    excerpt: record.excerpt,
    publishedAt: record.publishedAt,
    author: record.author,
    source: record.source,
    content: record.content,
    contentHTML: record.contentHTML,
    seoTitle: record.seoTitle,
    seoDescription: record.seoDescription,
  };
}
