import type { CmsPublicationRecord } from "./publication-cms-contract";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" &&
    value !== null &&
    !Array.isArray(value);
}

function isValidDate(value: unknown): value is string {
  return typeof value === "string" &&
    value.trim().length > 0 &&
    Number.isFinite(Date.parse(value));
}

function isOptionalString(value: unknown): boolean {
  return value === undefined || typeof value === "string";
}

export function isCmsPublicationRecord(
  value: unknown,
): value is CmsPublicationRecord {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    value.id.trim().length > 0 &&
    typeof value.slug === "string" &&
    value.slug.trim().length > 0 &&
    (value.type === "news" ||
      value.type === "statement" ||
      value.type === "press") &&
    (value.status === "draft" ||
      value.status === "published" ||
      value.status === "archived") &&
    typeof value.title === "string" &&
    value.title.trim().length > 0 &&
    typeof value.excerpt === "string" &&
    Array.isArray(value.content) &&
    value.content.every(
      (item: unknown) => typeof item === "string",
    ) &&
    isValidDate(value.createdAt) &&
    isValidDate(value.updatedAt) &&
    (value.publishedAt === undefined ||
      value.publishedAt === null ||
      isValidDate(value.publishedAt)) &&
    isOptionalString(value.author) &&
    isOptionalString(value.source) &&
    isOptionalString(value.seoTitle) &&
    isOptionalString(value.seoDescription)
  );
}
